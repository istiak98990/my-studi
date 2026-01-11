
import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  FileDown, 
  Search, 
  FileText, 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Type, 
  Save, 
  Check, 
  ChevronLeft,
  Heading1,
  Heading2,
  Loader2,
  Home,
  Tag
} from 'lucide-react';
import { Note, UserSettings } from '../types';
import { generateNotePDF } from '../utils/pdfGenerator';
import { CATEGORIES } from '../constants';

interface PersonalNotesProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  onBack: () => void;
  userSettings?: UserSettings;
}

const PersonalNotes: React.FC<PersonalNotesProps> = ({ notes, setNotes, onBack, userSettings }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isSaved, setIsSaved] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isEditing && editorRef.current && currentNote) {
      editorRef.current.innerHTML = currentNote.content || '';
    }
  }, [isEditing]);

  const execCommand = (command: string, value: string = '') => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      editorRef.current.focus();
    }
  };

  const startNewNote = () => {
    setCurrentNote({
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      content: '',
      category: 'Study',
      updatedAt: new Date()
    });
    setIsEditing(true);
    setIsSaved(false);
  };

  const saveNote = () => {
    if (!currentNote || !editorRef.current) return;
    
    const noteToSave = { 
      ...currentNote, 
      content: editorRef.current.innerHTML,
      updatedAt: new Date() 
    };

    setNotes(prev => {
      const exists = prev.find(n => n.id === noteToSave.id);
      if (exists) {
        return prev.map(n => n.id === noteToSave.id ? noteToSave : n);
      }
      return [noteToSave, ...prev];
    });
    
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 1500);
  };

  const handleExportPDF = async () => {
    if (!sheetRef.current) return;
    setIsExporting(true);
    const title = currentNote?.title || 'Untitled Note';
    await generateNotePDF(sheetRef.current, title);
    setIsExporting(false);
  };

  const deleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this note forever?")) {
      setNotes(prev => prev.filter(n => n.id !== id));
    }
  };

  const handleEdit = (note: Note, e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentNote({ ...note });
    setIsEditing(true);
    setIsSaved(false);
  };

  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (n.content || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || n.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const ToolbarButton = ({ onClick, icon: Icon, title }: any) => (
    <button 
      onMouseDown={(e) => { e.preventDefault(); onClick(); }} 
      title={title}
      className="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-300 transition-colors"
    >
      <Icon size={20} />
    </button>
  );

  return (
    <div className="p-6 md:p-12 h-screen flex flex-col overflow-hidden">
      {!isEditing ? (
        <>
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase">Academic Notes</h1>
              <p className="text-slate-500 text-sm">Create, organize, and export your study sheets.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={onBack}
                className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
              >
                <Home size={24} />
              </button>
              <button 
                onClick={startNewNote}
                className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-[1.5rem] transition-all shadow-xl shadow-indigo-100 font-black uppercase tracking-widest text-sm"
              >
                <Plus size={24} /> New Note
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 mb-10">
            <div className="flex-1 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
              <input 
                type="text" 
                placeholder="Search your notes..."
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[1.5rem] pl-16 pr-8 py-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {['All', ...CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest border transition-all whitespace-nowrap ${
                    selectedCategory === cat 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 flex-1 overflow-y-auto pb-24 custom-scrollbar pr-4">
            {filteredNotes.length === 0 ? (
              <div className="col-span-full text-center py-32 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-700">
                <FileText size={80} className="mx-auto text-slate-100 dark:text-slate-700 mb-8" />
                <h3 className="text-2xl font-black dark:text-white mb-3 uppercase tracking-tight">No Notes Found</h3>
                <p className="text-slate-400 max-w-sm mx-auto">Start taking notes to build your academic library.</p>
              </div>
            ) : (
              filteredNotes.map(note => (
                <div 
                  key={note.id} 
                  onClick={(e) => handleEdit(note, e)}
                  className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all cursor-pointer group flex flex-col overflow-hidden"
                >
                  <div className="h-2 bg-indigo-600 group-hover:h-4 transition-all" />
                  <div className="p-8 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-lg">
                        {note.category}
                      </span>
                      <button onClick={(e) => deleteNote(note.id, e)} className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <h3 className="font-black text-xl dark:text-white line-clamp-2 mb-4 uppercase tracking-tight h-14 leading-tight">
                      {note.title || 'Untitled Note'}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-4 flex-1 mb-8 leading-relaxed">
                      {note.content?.replace(/<[^>]*>/g, '') || 'Empty note...'}
                    </p>
                    <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-t border-slate-50 dark:border-slate-700 pt-6">
                      <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
                      <span className="text-indigo-600 group-hover:translate-x-2 transition-transform font-black">EXPORT PDF &rarr;</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-6 duration-500">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-8 bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="flex items-center gap-6 w-full md:w-auto">
              <button 
                onClick={() => setIsEditing(false)} 
                className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-200 transition-all shadow-sm"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="flex-1 md:w-80">
                <input 
                  type="text" 
                  placeholder="Note Title..."
                  className="bg-transparent text-2xl font-black outline-none dark:text-white border-b-2 border-transparent focus:border-indigo-600 px-2 transition-all w-full uppercase tracking-tighter"
                  value={currentNote?.title || ''}
                  onChange={(e) => setCurrentNote(prev => prev ? { ...prev, title: e.target.value } : null)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
               <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-100 dark:border-slate-800">
                  <Tag size={16} className="text-slate-400" />
                  <select 
                    value={currentNote?.category}
                    onChange={(e) => setCurrentNote(prev => prev ? { ...prev, category: e.target.value } : null)}
                    className="bg-transparent text-xs font-black uppercase tracking-widest dark:text-white outline-none"
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
               </div>
              <button 
                onClick={handleExportPDF}
                disabled={isExporting}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-200 transition-all disabled:opacity-50"
              >
                {isExporting ? <Loader2 size={18} className="animate-spin" /> : <FileDown size={18} />}
                Export PDF
              </button>
              <button 
                onClick={saveNote}
                className={`flex items-center justify-center gap-3 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl ${
                  isSaved 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
                }`}
              >
                {isSaved ? <><Check size={18} /> Saved</> : <><Save size={18} /> Save Note</>}
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-3 rounded-t-[2.5rem] border-x border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 shadow-sm sticky top-0 z-10">
            <ToolbarButton onClick={() => execCommand('bold')} icon={Bold} title="Bold" />
            <ToolbarButton onClick={() => execCommand('italic')} icon={Italic} title="Italic" />
            <ToolbarButton onClick={() => execCommand('underline')} icon={Underline} title="Underline" />
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2" />
            <ToolbarButton onClick={() => execCommand('formatBlock', 'h1')} icon={Heading1} title="H1" />
            <ToolbarButton onClick={() => execCommand('formatBlock', 'h2')} icon={Heading2} title="H2" />
            <ToolbarButton onClick={() => execCommand('formatBlock', 'p')} icon={Type} title="Text" />
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2" />
            <ToolbarButton onClick={() => execCommand('insertUnorderedList')} icon={List} title="Bullets" />
            <ToolbarButton onClick={() => execCommand('insertOrderedList')} icon={ListOrdered} title="Numbers" />
            <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2" />
            <ToolbarButton onClick={() => execCommand('justifyLeft')} icon={AlignLeft} title="Left" />
            <ToolbarButton onClick={() => execCommand('justifyCenter')} icon={AlignCenter} title="Center" />
            <ToolbarButton onClick={() => execCommand('justifyRight')} icon={AlignRight} title="Right" />
          </div>

          <div className="flex-1 bg-slate-50 dark:bg-slate-900 overflow-y-auto p-4 md:p-12 custom-scrollbar border-x border-b border-slate-200 dark:border-slate-700 rounded-b-[2.5rem]">
            <div 
              ref={sheetRef}
              className="mx-auto bg-white w-full max-w-[850px] min-h-[1100px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] p-12 md:p-20 flex flex-col outline-none text-slate-900 text-lg leading-relaxed prose prose-indigo max-w-none"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              <div className="border-b-4 border-indigo-600 pb-10 mb-16 flex justify-between items-end">
                <div>
                  <h1 className="text-4xl font-black text-slate-900 m-0 leading-none uppercase tracking-tighter">
                    {currentNote?.title || 'UNTITLED ACADEMIC NOTE'}
                  </h1>
                  <p className="text-slate-400 text-xs mt-4 font-sans font-black uppercase tracking-[0.4em]">
                    SUBJECT: {currentNote?.category} • ACADEMIC RECORD
                  </p>
                </div>
                <div className="text-right font-sans text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                  {new Date().toLocaleDateString()}
                  <div className="mt-1 text-indigo-500">{userSettings?.userName || 'SmartStudy Scholar'}</div>
                </div>
              </div>

              <div 
                ref={editorRef}
                contentEditable
                onInput={() => setIsSaved(false)}
                className="outline-none min-h-[850px] flex-1 dark:text-slate-900"
              />
              
              <div className="mt-24 pt-10 border-t-2 border-slate-100 text-[10px] text-slate-400 font-sans text-center font-black uppercase tracking-[0.4em]">
                {userSettings?.schoolName ? `${userSettings.schoolName} | ` : ''} SmartStudy by istiak
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalNotes;
