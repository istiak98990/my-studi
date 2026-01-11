
import React, { useState } from 'react';
import { Plus, Check, Clock, Trash2, Tag, Timer, Home } from 'lucide-react';
import { Activity } from '../types';
import { CATEGORIES as APP_CATEGORIES } from '../constants';

interface ActivityLoggerProps {
  activities: Activity[];
  setActivities: React.Dispatch<React.SetStateAction<Activity[]>>;
  onBack: () => void;
}

const ActivityLogger: React.FC<ActivityLoggerProps> = ({ activities, setActivities, onBack }) => {
  const [newLog, setNewLog] = useState('');
  const [duration, setDuration] = useState('30');
  const [selectedCategory, setSelectedCategory] = useState(APP_CATEGORIES[0]);

  const addLog = () => {
    if (!newLog.trim()) return;
    const activity: Activity = {
      id: Math.random().toString(36).substr(2, 9),
      text: newLog,
      timestamp: new Date(),
      category: selectedCategory,
      status: 'Ongoing',
      duration: parseInt(duration) || 0
    };
    setActivities([activity, ...activities]);
    setNewLog('');
  };

  const toggleStatus = (id: string) => {
    setActivities(prev => prev.map(a => 
      a.id === id ? { ...a, status: a.status === 'Ongoing' ? 'Complete' : 'Ongoing' } : a
    ));
  };

  const deleteActivity = (id: string) => {
    setActivities(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="p-6 md:p-12 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase">Activity Logger</h1>
          <p className="text-slate-500 text-sm">Track your daily study progress and tasks.</p>
        </div>
        <button 
          onClick={onBack}
          className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
        >
          <Home size={24} />
        </button>
      </div>
      
      <div className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 shadow-sm border border-slate-200 dark:border-slate-700 mb-8">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              placeholder="What are you doing right now?"
              className="flex-1 bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 dark:text-white transition-all font-bold"
              value={newLog}
              onChange={(e) => setNewLog(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addLog()}
            />
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 px-6 rounded-2xl border border-slate-100 dark:border-slate-800">
              <Timer size={20} className="text-slate-400" />
              <input 
                type="number" 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-20 bg-transparent outline-none dark:text-white font-black text-xl"
                placeholder="Min"
              />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Min</span>
            </div>
            <button 
              onClick={addLog}
              className="bg-indigo-600 hover:bg-indigo-700 text-white h-16 px-10 rounded-2xl flex items-center justify-center transition-all shadow-xl shadow-indigo-200 dark:shadow-none font-black uppercase tracking-wider"
            >
              Log Session
            </button>
          </div>
          
          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-black uppercase tracking-widest whitespace-nowrap mr-2">
              <Tag size={16} /> Category:
            </div>
            {APP_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap border uppercase tracking-widest ${
                  selectedCategory === cat 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:border-indigo-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {activities.length === 0 ? (
          <div className="text-center py-24 bg-white dark:bg-slate-800 rounded-[2rem] border border-dashed border-slate-300 dark:border-slate-700">
            <Clock size={64} className="mx-auto text-slate-200 dark:text-slate-700 mb-6" />
            <h3 className="text-xl font-bold dark:text-white mb-2">No activities yet</h3>
            <p className="text-slate-400">Your timeline is empty. Start by logging an activity.</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className={`group flex items-center gap-6 p-6 bg-white dark:bg-slate-800 rounded-[1.5rem] border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-lg ${activity.status === 'Complete' ? 'opacity-70 bg-slate-50/50' : ''}`}>
              <button 
                onClick={() => toggleStatus(activity.id)}
                className={`h-8 w-8 rounded-xl border-2 flex items-center justify-center transition-all ${activity.status === 'Complete' ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-600'}`}
              >
                {activity.status === 'Complete' && <Check size={18} />}
              </button>
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className={`text-[10px] px-3 py-1 rounded-lg uppercase tracking-widest font-black ${activity.category === 'Study' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>{activity.category}</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{activity.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {activity.duration} MINS</span>
                </div>
                <p className={`text-slate-800 dark:text-slate-200 font-bold text-lg ${activity.status === 'Complete' ? 'line-through' : ''}`}>{activity.text}</p>
              </div>
              <button onClick={() => deleteActivity(activity.id)} className="opacity-0 group-hover:opacity-100 p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all"><Trash2 size={20} /></button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityLogger;
