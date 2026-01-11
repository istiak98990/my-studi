
import React, { useState } from 'react';
import { Plus, Download, Trash2, Calendar, FileDown, Clock, Home } from 'lucide-react';
import { RoutineItem } from '../types';
import { DAYS as APP_DAYS, COLORS } from '../constants';
import { generateRoutinePDF } from '../utils/pdfGenerator';

interface RoutineBuilderProps {
  routine: RoutineItem[];
  setRoutine: React.Dispatch<React.SetStateAction<RoutineItem[]>>;
  compact?: boolean;
  onBack: () => void;
}

const RoutineBuilder: React.FC<RoutineBuilderProps> = ({ routine, setRoutine, compact = false, onBack }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [selectedDay, setSelectedDay] = useState(APP_DAYS[0]);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  const addItem = () => {
    if (!newSubject.trim()) return;
    const item: RoutineItem = {
      id: Math.random().toString(36).substr(2, 9),
      day: selectedDay,
      subject: newSubject,
      startTime,
      endTime,
      color: selectedColor
    };
    setRoutine([...routine, item]);
    setNewSubject('');
    setShowAdd(false);
  };

  const deleteItem = (id: string) => {
    setRoutine(prev => prev.filter(item => item.id !== id));
  };

  const handleExport = () => {
    generateRoutinePDF(routine);
  };

  return (
    <div className="p-6 md:p-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase">Routine Builder</h1>
          <p className="text-slate-500 text-sm">Optimize your weekly study schedule.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={onBack}
            className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
          >
            <Home size={24} />
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl transition-all shadow-xl shadow-emerald-200 font-bold"
          >
            <FileDown size={20} /> Export PDF
          </button>
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl transition-all shadow-xl shadow-indigo-200 font-bold"
          >
            <Plus size={20} /> Add Session
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-white dark:bg-slate-800 rounded-[2rem] p-8 shadow-2xl border border-indigo-100 dark:border-indigo-900/30 mb-12 animate-in fade-in slide-in-from-top-4">
          <h3 className="text-xl font-black mb-6 dark:text-white uppercase tracking-tight">Schedule New Session</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Subject / Task Name</label>
              <input 
                type="text" 
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold"
                placeholder="Physics 101"
              />
            </div>
            
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Day</label>
              <select 
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold appearance-none"
              >
                {APP_DAYS.map(day => <option key={day} value={day}>{day}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Start</label>
                <input 
                  type="time" 
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">End</label>
                <input 
                  type="time" 
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white font-bold" 
                />
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Label Color</label>
              <div className="flex gap-4">
                {COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-12 w-12 rounded-2xl border-4 transition-all ${color} ${selectedColor === color ? 'border-white ring-4 ring-indigo-500 dark:ring-offset-slate-900' : 'border-transparent'}`}
                  />
                ))}
              </div>
            </div>

            <div className="md:col-span-3 flex gap-4 pt-6 border-t border-slate-100 dark:border-slate-700">
              <button onClick={addItem} className="flex-1 bg-indigo-600 text-white font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">Save to Schedule</button>
              <button onClick={() => setShowAdd(false)} className="flex-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-all">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-12">
        {APP_DAYS.map(day => {
          const dayItems = routine.filter(item => item.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
          
          return (
            <div key={day} className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 flex items-center gap-3">
                <Calendar size={16} className="text-indigo-400" /> {day}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {dayItems.length === 0 ? (
                  <div className="p-8 rounded-[1.5rem] border border-dashed border-slate-200 dark:border-slate-800 text-slate-400 text-xs italic font-bold">
                    No sessions scheduled for this day
                  </div>
                ) : (
                  dayItems.map(item => (
                    <div key={item.id} className={`group relative p-6 rounded-[1.5rem] border ${item.color} shadow-sm transition-all hover:shadow-xl hover:-translate-y-1`}>
                      <button 
                        onClick={() => deleteItem(item.id)}
                        className="absolute -top-3 -right-3 bg-white dark:bg-slate-800 text-rose-500 p-2 rounded-xl border border-rose-200 dark:border-rose-900/30 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <Trash2 size={16} />
                      </button>
                      <div className="font-black text-lg mb-2 truncate">{item.subject}</div>
                      <div className="text-[10px] font-black uppercase tracking-widest opacity-80 flex items-center gap-2">
                        <Clock size={14} /> {item.startTime} - {item.endTime}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RoutineBuilder;
