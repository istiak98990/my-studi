
import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, Target, Calendar, Clock, ArrowUpRight, Home } from 'lucide-react';
import { Activity, RoutineItem, UserSettings } from '../types';

interface StudyAnalyticsProps {
  activities: Activity[];
  routine: RoutineItem[];
  userSettings: UserSettings;
  onBack: () => void;
}

const StudyAnalytics: React.FC<StudyAnalyticsProps> = ({ activities, routine, userSettings, onBack }) => {
  const stats = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const studyLogs = activities.filter(a => a.category === 'Study' && a.status === 'Complete');

    const dailyActual = studyLogs
      .filter(a => new Date(a.timestamp) >= today)
      .reduce((acc, curr) => acc + (curr.duration || 0), 0) / 60;

    const weeklyActual = studyLogs
      .filter(a => new Date(a.timestamp) >= startOfWeek)
      .reduce((acc, curr) => acc + (curr.duration || 0), 0) / 60;

    const monthlyActual = studyLogs
      .filter(a => new Date(a.timestamp) >= startOfMonth)
      .reduce((acc, curr) => acc + (curr.duration || 0), 0) / 60;

    const weeklyGoal = userSettings.dailyGoalHours * 7;
    const monthlyGoal = userSettings.dailyGoalHours * 30;

    return {
      daily: { actual: dailyActual, target: userSettings.dailyGoalHours },
      weekly: { actual: weeklyActual, target: weeklyGoal },
      monthly: { actual: monthlyActual, target: monthlyGoal }
    };
  }, [activities, routine, userSettings]);

  return (
    <div className="p-6 md:p-12 space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase flex items-center gap-3">
            <BarChart3 className="text-indigo-600" size={32} /> Study Analytics
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Monitoring your academic growth and consistency.</p>
        </div>
        <button 
          onClick={onBack}
          className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
        >
          <Home size={24} />
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <StatCard 
          title="Today's Progress" 
          actual={stats.daily.actual} 
          target={stats.daily.target} 
          icon={<Clock className="text-blue-500" />} 
          label="Daily"
          color="bg-blue-500"
        />
        <StatCard 
          title="Weekly Summary" 
          actual={stats.weekly.actual} 
          target={stats.weekly.target} 
          icon={<Calendar className="text-emerald-500" />} 
          label="Weekly"
          color="bg-emerald-500"
        />
        <StatCard 
          title="Monthly Outlook" 
          actual={stats.monthly.actual} 
          target={stats.monthly.target} 
          icon={<TrendingUp className="text-violet-500" />} 
          label="Monthly"
          color="bg-violet-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] border border-slate-200 dark:border-slate-700 shadow-sm">
          <h3 className="text-xl font-black mb-8 dark:text-white flex items-center gap-3 uppercase tracking-tight">
            <Target className="text-indigo-600" size={24} /> Performance Insights
          </h3>
          <div className="space-y-6">
            <InsightRow 
              label="Task Efficiency" 
              value={`${Math.min(100, Math.round((stats.daily.actual / stats.daily.target) * 100))}%`} 
              desc="Achievement vs daily goal ratio." 
            />
            <InsightRow 
              label="Consistency" 
              value={stats.weekly.actual > 10 ? 'High' : 'Steady'} 
              desc="Analysis of weekly study duration." 
            />
            <InsightRow 
              label="Total Focus Time" 
              value={`${Math.round(stats.monthly.actual)}H`} 
              desc="Total focused study time this month." 
            />
          </div>
        </div>

        <div className="bg-indigo-600 p-10 rounded-[2.5rem] text-white shadow-2xl flex flex-col justify-between group overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-all duration-1000"></div>
          <div>
            <div className="flex items-center gap-3 text-indigo-100 text-xs font-black uppercase tracking-[0.3em] mb-6">
              <ArrowUpRight size={18} /> Daily Motivation
            </div>
            <h2 className="text-3xl font-black leading-tight uppercase tracking-tight">
              {stats.daily.actual >= stats.daily.target 
                ? "Excellent! Target achieved. You are mastering your schedule." 
                : "The journey of a thousand miles begins with a single minute."}
            </h2>
          </div>
          <p className="text-indigo-100/70 mt-10 font-black uppercase tracking-[0.2em] text-[10px]">
            SmartStudy • Analytics Division
          </p>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, actual, target, icon, label, color }: any) => {
  const percentage = Math.min(100, (actual / target) * 100);
  return (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-700 shadow-sm transition-all hover:shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">{icon}</div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{label}</span>
      </div>
      <h3 className="text-slate-400 font-black uppercase tracking-widest text-xs mb-2">{title}</h3>
      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-4xl font-black dark:text-white">{actual.toFixed(1)}H</span>
        <span className="text-slate-400 font-bold">/ {target}H</span>
      </div>
      <div className="w-full h-4 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-1000 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-3 text-right">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{Math.round(percentage)}% DONE</span>
      </div>
    </div>
  );
};

const InsightRow = ({ label, value, desc }: any) => (
  <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl transition-all hover:bg-slate-100 dark:hover:bg-slate-800">
    <div className="flex-1">
      <div className="flex justify-between items-center mb-1">
        <span className="font-black dark:text-white uppercase tracking-tighter">{label}</span>
        <span className="text-indigo-600 dark:text-indigo-400 font-black text-xl">{value}</span>
      </div>
      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{desc}</p>
    </div>
  </div>
);

export default StudyAnalytics;
