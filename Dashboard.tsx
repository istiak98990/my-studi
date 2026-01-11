
import React from 'react';
import { 
  Clock, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  PlusCircle, 
  User, 
  BarChart3, 
  BookOpen, 
  StickyNote, 
  Bot, 
  Settings,
  Edit3
} from 'lucide-react';
import { Activity, RoutineItem, NavItem, UserSettings } from '../types';
import { TRANSLATIONS } from '../constants';

interface DashboardProps {
  activities: Activity[];
  routine: RoutineItem[];
  onNavigate: (tab: NavItem) => void;
  userSettings: UserSettings;
}

const Dashboard: React.FC<DashboardProps> = ({ activities, routine, onNavigate, userSettings }) => {
  const lastActivity = activities[0];
  const t = TRANSLATIONS[userSettings.language];
  
  const menuItems: { id: NavItem, label: string, icon: React.ReactNode, color: string }[] = [
    { id: 'analytics', label: t.analytics, icon: <BarChart3 size={28} />, color: 'bg-blue-500' },
    { id: 'logger', label: t.logger, icon: <Clock size={28} />, color: 'bg-emerald-500' },
    { id: 'routine', label: t.routine, icon: <Calendar size={28} />, color: 'bg-violet-500' },
    { id: 'library', label: t.library, icon: <BookOpen size={28} />, color: 'bg-amber-500' },
    { id: 'notes', label: 'Smart Notes', icon: <StickyNote size={28} />, color: 'bg-rose-500' },
    { id: 'ai', label: t.ai, icon: <Bot size={28} />, color: 'bg-indigo-500' },
    { id: 'settings', label: t.settings, icon: <Settings size={28} />, color: 'bg-slate-600' },
  ];

  return (
    <div className="p-6 md:p-12 space-y-12 pb-24">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
           <div className="relative group cursor-pointer" onClick={() => onNavigate('settings')}>
              {userSettings.profileImage ? (
                <div className="w-16 h-16 rounded-[1.25rem] overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl shadow-indigo-100 dark:shadow-none transition-transform group-hover:scale-105">
                  <img src={userSettings.profileImage} alt="Profile" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-indigo-600 rounded-[1.25rem] flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-indigo-200 dark:shadow-none transition-transform group-hover:scale-105">
                  {userSettings.userName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-slate-50 dark:border-slate-900 rounded-full"></div>
           </div>
           <div>
              <div className="flex items-center gap-2">
                 <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none">SmartStudy</h1>
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mt-1">
                {t.welcome}, {userSettings.userName} {userSettings.schoolName ? `• ${userSettings.schoolName}` : ''}
              </p>
           </div>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate('notes')}
            className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-xs border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-100 transition-all"
          >
            <Edit3 size={18} /> Quick Note
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-slate-600 dark:text-slate-300"
          >
            <Settings size={24} />
          </button>
        </div>
      </header>

      <section>
        <h3 className="text-xl font-black dark:text-white mb-8 uppercase tracking-widest text-slate-400 flex items-center gap-3">
           <div className="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
           {t.features}
           <div className="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center p-6 bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all group"
            >
              <div className={`w-16 h-16 ${item.color} text-white rounded-[1.5rem] flex items-center justify-center mb-5 shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <span className="font-black text-slate-800 dark:text-white text-xs whitespace-nowrap uppercase tracking-tighter">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-200 dark:shadow-none flex flex-col justify-between min-h-[200px] relative overflow-hidden group">
          <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
          <div>
            <span className="text-indigo-100 text-xs font-black uppercase tracking-widest opacity-80">{t.currentTask}</span>
            <h2 className="text-2xl font-black mt-3 leading-tight">
              {lastActivity && lastActivity.status === 'Ongoing' ? lastActivity.text : 'No active session'}
            </h2>
          </div>
          <button onClick={() => onNavigate('logger')} className="mt-6 flex items-center justify-between bg-white/20 hover:bg-white/30 px-6 py-4 rounded-2xl transition-all backdrop-blur-sm">
            <span className="text-sm font-black uppercase tracking-wider">Update Timeline</span>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between min-h-[200px]">
          <div>
            <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Your Notes</span>
            <h2 className="text-2xl font-black mt-3 dark:text-white leading-tight">
              {activities.length > 0 ? `${activities.length} Active Records` : 'Start Organizing'}
            </h2>
          </div>
          <button onClick={() => onNavigate('notes')} className="mt-6 flex items-center justify-between text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-wider text-sm hover:translate-x-1 transition-transform">
            <span>Open Notebook</span>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between min-h-[200px]">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-xs font-black uppercase tracking-widest">{t.completed}</span>
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600">
               <CheckCircle2 size={24} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-5xl font-black dark:text-white">{activities.filter(a => a.status === 'Complete').length}</span>
            <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Sessions Done</span>
          </div>
          <button onClick={() => onNavigate('logger')} className="mt-6 text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-wider text-sm flex items-center gap-2 group">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl group-hover:scale-110 transition-transform">
              <PlusCircle size={18} />
            </div>
            Add New Record
          </button>
        </div>
      </div>

      <footer className="pt-12 border-t border-slate-200 dark:border-slate-700 text-center">
        <p className="text-slate-400 text-[10px] font-black flex items-center justify-center gap-3 uppercase tracking-[0.3em]">
           SMARTSTUDY <div className="w-1 h-1 bg-indigo-300 rounded-full"></div> CONCEPT BY ISTIAK
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
