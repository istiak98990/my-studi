
import React, { useState, useRef } from 'react';
import { Send, Bot, User, Loader2, Image as ImageIcon, X, Home } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { UserSettings } from '../types';

interface AIAssistantProps {
  userSettings?: UserSettings;
  onBack: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ userSettings, onBack }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; image?: string }[]>([
    { role: 'bot', text: `Hello! I am istiak, your SmartStudy AI assistant. How can I help you with your studies today, ${userSettings?.userName || 'Scholar'}?` }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const sendMessage = async () => {
    if ((!input.trim() && !selectedImage) || loading) return;

    const userMsg = { role: 'user' as const, text: input, image: selectedImage || undefined };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentImage = selectedImage;
    setInput('');
    setSelectedImage(null);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let contents: any;

      if (currentImage) {
        const base64Data = currentImage.split(',')[1];
        const mimeType = currentImage.split(';')[0].split(':')[1];
        contents = {
          parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: currentInput || "Describe this image and help me understand it in a study context." }
          ]
        };
      } else {
        contents = currentInput;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents,
        config: {
            systemInstruction: `You are 'istiak', a friendly and highly knowledgeable AI assistant for students. The student's name is ${userSettings?.userName || 'Scholar'}. Your tone should be supportive. Keep answers concise.`
        }
      });

      setMessages(prev => [...prev, { role: 'bot', text: response.text || "I'm having trouble thinking right now." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to AI." }]);
    } finally {
      setLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  return (
    <div className="p-6 md:p-12 h-screen flex flex-col max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase flex items-center gap-3">
            <Bot className="text-indigo-600" size={32} /> istiak AI
          </h1>
          <p className="text-slate-500 text-sm font-medium">Your personalized study companion powered by Gemini.</p>
        </div>
        <button 
          onClick={onBack}
          className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
        >
          <Home size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto mb-8 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 p-8 custom-scrollbar space-y-6 shadow-inner relative">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-3xl p-6 ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 dark:shadow-none' 
                : 'bg-slate-100 dark:bg-slate-700 dark:text-slate-200 text-slate-800'
            }`}>
              <div className="flex items-center gap-2 mb-3 font-black text-[10px] uppercase tracking-widest opacity-60">
                {msg.role === 'user' ? <><User size={12} /> {userSettings?.userName || 'YOU'}</> : <><Bot size={12} /> ISTIAK AI</>}
              </div>
              {msg.image && (
                <img src={msg.image} alt="User upload" className="max-h-80 rounded-2xl mb-4 border border-indigo-400/20" />
              )}
              <div className="whitespace-pre-wrap text-sm leading-relaxed font-medium">{msg.text}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl p-6 flex items-center gap-3 text-slate-500 font-bold uppercase tracking-widest text-[10px]">
              <Loader2 className="animate-spin" size={16} />
              istiak is reflecting...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="relative">
        {selectedImage && (
          <div className="absolute bottom-full mb-6 left-0 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-4">
            <img src={selectedImage} alt="Selected" className="h-16 w-16 object-cover rounded-xl" />
            <button onClick={() => setSelectedImage(null)} className="p-2 bg-rose-100 text-rose-600 rounded-xl">
              <X size={16} />
            </button>
          </div>
        )}
        <div className="flex gap-4 items-end bg-white dark:bg-slate-800 p-2 rounded-[2rem] border border-slate-200 dark:border-slate-700 shadow-xl">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageSelect} 
            accept="image/*" 
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className={`p-5 rounded-3xl transition-all ${selectedImage ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 dark:bg-slate-900 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}`}
          >
            <ImageIcon size={26} />
          </button>
          <textarea 
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="Talk to istiak..."
            className="flex-1 bg-transparent border-0 rounded-2xl px-4 py-5 outline-none dark:text-white resize-none font-bold text-lg"
          />
          <button 
            onClick={sendMessage}
            disabled={loading || (!input.trim() && !selectedImage)}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white h-16 w-16 rounded-[1.5rem] flex items-center justify-center transition-all shadow-xl shadow-indigo-100"
          >
            <Send size={26} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
