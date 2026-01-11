
import React, { useRef } from 'react';
import { 
  Sun, Moon, Monitor, User, GraduationCap, Layout, MessageSquare, 
  Type, Save, Target, Globe, CaseUpper, Home, Bot, Grid, Camera, Trash2
} from 'lucide-react';
import { Theme, UserSettings, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsViewProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  userSettings: UserSettings;
  setUserSettings: React.Dispatch<React.SetStateAction<UserSettings>>;
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ theme, setTheme, userSettings, setUserSettings, onBack }) => {
  const t = TRANSLATIONS[userSettings.language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleSettingChange = (key: keyof UserSettings, value: any) => {
    setUserSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleSettingChange('profileImage', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'bn', label: 'বাংলা', flag: '🇧🇩' },
    { code: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  ];

  const fonts = [
    { name: 'Default (Inter)', value: 'Inter', sample: 'SmartStudy - স্মার্টস্টাডি' },
    { name: 'Hind Siliguri', value: 'Hind Siliguri', sample: 'স্মার্টস্টাডি - Hind Siliguri' },
    { name: 'Noto Sans Bengali', value: 'Noto Sans Bengali', sample: 'স্মার্টস্টাডি - Noto Sans' },
    { name: 'Merriweather', value: 'Merriweather', sample: 'স্মার্টস্টাডি - Merriweather' },
    { name: 'Roboto Mono', value: 'Roboto Mono', sample: 'স্মার্টস্টাডি - Roboto Mono' },
  ];

  const fontSizes: { id: 'small' | 'medium' | 'large'; label: string; iconSize: number }[] = [
    { id: 'small', label: 'Small', iconSize: 14 },
    { id: 'medium', label: 'Medium', iconSize: 18 },
    { id: 'large', label: 'Large', iconSize: 22 },
  ];

  const aiTones: { id: 'formal' | 'friendly' | 'mentor'; label: string }[] = [
    { id: 'formal', label: 'Formal' },
    { id: 'friendly', label: 'Friendly' },
    { id: 'mentor', label: 'Mentor' },
  ];

  return (
    <div className="p-6 md:p-12 pb-24 max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase">{t.settings}</h1>
          <p className="text-slate-500 dark:text-slate-400">Total control over your SmartStudy experience.</p>
        </div>
        <button 
          onClick={onBack}
          className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
        >
          <Home size={24} />
        </button>
      </header>

      {/* User Profile Section */}
      <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-10">
        <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
          <User className="text-indigo-600" size={24} /> {t.profile}
        </h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
           <div className="relative">
              <div className="w-32 h-32 rounded-[2rem] bg-indigo-50 dark:bg-slate-900 border-4 border-indigo-100 dark:border-slate-700 overflow-hidden flex items-center justify-center shadow-inner group">
                {userSettings.profileImage ? (
                  <img src={userSettings.profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={48} className="text-indigo-200" />
                )}
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                >
                  <Camera className="text-white" size={24} />
                </div>
              </div>
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
              {userSettings.profileImage && (
                <button 
                  onClick={() => handleSettingChange('profileImage', undefined)}
                  className="absolute -top-2 -right-2 p-2 bg-rose-500 text-white rounded-xl shadow-lg hover:scale-110 transition-transform"
                >
                  <Trash2 size={14} />
                </button>
              )}
           </div>

           <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">{t.userName}</label>
                <input 
                  type="text" 
                  value={userSettings.userName}
                  onChange={(e) => handleSettingChange('userName', e.target.value)}
                  placeholder="Ex: Istiak Ahmed"
                  className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 outline-none dark:text-white font-bold transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">{t.schoolName}</label>
                <input 
                  type="text" 
                  value={userSettings.schoolName}
                  onChange={(e) => handleSettingChange('schoolName', e.target.value)}
                  placeholder="Ex: Notre Dame College"
                  className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 outline-none dark:text-white font-bold transition-all"
                />
              </div>
           </div>
        </div>
      </section>

      {/* AI & Display Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-8">
          <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
            <Bot className="text-indigo-600" size={24} /> {t.aiTone}
          </h2>
          <div className="flex gap-3 flex-wrap">
            {aiTones.map(tone => (
              <button
                key={tone.id}
                onClick={() => handleSettingChange('aiTone', tone.id)}
                className={`flex-1 px-6 py-4 rounded-2xl border-2 font-black uppercase tracking-widest text-xs transition-all ${userSettings.aiTone === tone.id ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400' : 'border-slate-100 dark:border-slate-700 text-slate-500'}`}
              >
                {tone.label}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-8">
          <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
            <Grid className="text-indigo-600" size={24} /> {t.routine}
          </h2>
          <button
            onClick={() => handleSettingChange('compactRoutine', !userSettings.compactRoutine)}
            className={`w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${userSettings.compactRoutine ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-100 dark:border-slate-700'}`}
          >
            <span className="font-black text-xs uppercase tracking-widest dark:text-white">{t.compactRoutine}</span>
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${userSettings.compactRoutine ? 'bg-indigo-600' : 'bg-slate-200'}`}>
               <div className={`w-4 h-4 bg-white rounded-full transition-transform ${userSettings.compactRoutine ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
          </button>
        </section>
      </div>

      <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-8">
        <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
          <Globe className="text-indigo-600" size={24} /> {t.language}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSettingChange('language', lang.code)}
              className={`p-6 rounded-[1.5rem] border-2 flex flex-col items-center gap-4 transition-all ${userSettings.language === lang.code ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 shadow-lg' : 'border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              <span className="text-4xl">{lang.flag}</span>
              <span className="font-black text-sm uppercase tracking-widest">{lang.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="space-y-6">
              <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
                <CaseUpper className="text-indigo-600" size={24} /> {t.font}
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {fonts.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => handleSettingChange('fontFamily', f.value)}
                    className={`p-5 rounded-2xl border-2 text-left transition-all ${userSettings.fontFamily === f.value ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 shadow-md' : 'border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                    style={{ fontFamily: f.value }}
                  >
                    <div className="font-black text-sm mb-2 dark:text-white">{f.name}</div>
                    <div className="text-slate-400 text-xs truncate font-medium">{f.sample}</div>
                  </button>
                ))}
              </div>
           </div>

           <div className="space-y-6">
              <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
                <Type className="text-indigo-600" size={24} /> {t.fontSize}
              </h2>
              <div className="flex flex-col gap-4">
                 {fontSizes.map((size) => (
                   <button
                    key={size.id}
                    onClick={() => handleSettingChange('fontSize', size.id)}
                    className={`p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${userSettings.fontSize === size.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400 shadow-md' : 'border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                   >
                     <span className="font-black uppercase tracking-widest">{size.label}</span>
                     <Type size={size.iconSize} className={userSettings.fontSize === size.id ? 'text-indigo-600' : 'text-slate-400'} />
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-10 shadow-sm border border-slate-200 dark:border-slate-700 space-y-8">
        <h2 className="text-xl font-black flex items-center gap-3 dark:text-white uppercase tracking-tight">
          <Layout className="text-indigo-600" size={24} /> {t.appearance}
        </h2>
        <div className="flex gap-4 flex-wrap">
          <ThemeButton active={theme === 'light'} icon={<Sun size={24} />} label="Light" onClick={() => setTheme('light')} />
          <ThemeButton active={theme === 'dark'} icon={<Moon size={24} />} label="Dark" onClick={() => setTheme('dark')} />
          <ThemeButton active={theme === 'system'} icon={<Monitor size={24} />} label="System" onClick={() => setTheme('system')} />
        </div>
      </section>

      <div className="flex items-center justify-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] py-6">
         <Save size={14} /> PERSISTENT STORAGE ACTIVE
      </div>
    </div>
  );
};

interface ThemeButtonProps { active: boolean; icon: React.ReactNode; label: string; onClick: () => void; }
const ThemeButton: React.FC<ThemeButtonProps> = ({ active, icon, label, onClick }) => (
  <button onClick={onClick} className={`flex items-center gap-3 px-8 py-5 rounded-2xl border-2 transition-all font-black uppercase tracking-widest text-xs ${active ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400 shadow-lg' : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
    {icon} {label}
  </button>
);

export default SettingsView;
