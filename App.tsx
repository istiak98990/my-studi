
import React, { useState, useEffect } from 'react';
import { NavItem, Theme, Activity, RoutineItem, Note, UserSettings, Language } from './types';
import { MOCK_ROUTINE, CATEGORIES, TRANSLATIONS } from './constants';
import Dashboard from './components/Dashboard';
import ActivityLogger from './components/ActivityLogger';
import RoutineBuilder from './components/RoutineBuilder';
import NctbLibrary from './components/NctbLibrary';
import PersonalNotes from './components/PersonalNotes';
import AIAssistant from './components/AIAssistant';
import SettingsView from './components/SettingsView';
import StudyAnalytics from './components/StudyAnalytics';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavItem>('dashboard');
  const [theme, setTheme] = useState<Theme>('system');
  
  // Persistence Loading
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('smartstudy_activities');
    return saved ? JSON.parse(saved).map((a: any) => ({ ...a, timestamp: new Date(a.timestamp) })) : [];
  });
  
  const [routine, setRoutine] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem('smartstudy_routine');
    return saved ? JSON.parse(saved) : MOCK_ROUTINE;
  });
  
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('smartstudy_notes');
    return saved ? JSON.parse(saved).map((n: any) => ({ ...n, updatedAt: new Date(n.updatedAt) })) : [];
  });

  const [userSettings, setUserSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('smartstudy_settings');
    return saved ? JSON.parse(saved) : {
      userName: 'Scholar',
      schoolName: '',
      defaultCategory: CATEGORIES[0],
      fontSize: 'medium',
      fontFamily: 'Inter',
      compactRoutine: false,
      aiTone: 'friendly',
      dailyGoalHours: 4,
      language: 'en'
    };
  });

  const t = TRANSLATIONS[userSettings.language];

  // Persistence Saving
  useEffect(() => {
    localStorage.setItem('smartstudy_settings', JSON.stringify(userSettings));
    document.documentElement.dir = userSettings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = userSettings.language;
  }, [userSettings]);

  useEffect(() => {
    localStorage.setItem('smartstudy_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('smartstudy_routine', JSON.stringify(routine));
  }, [routine]);

  useEffect(() => {
    localStorage.setItem('smartstudy_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    const root = window.document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const appliedTheme = theme === 'system' ? systemTheme : theme;
    root.classList.remove('light', 'dark');
    root.classList.add(appliedTheme);
  }, [theme]);

  const navigateTo = (tab: NavItem) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard activities={activities} routine={routine} onNavigate={navigateTo} userSettings={userSettings} />;
      case 'logger':
        return <ActivityLogger activities={activities} setActivities={setActivities} onBack={() => navigateTo('dashboard')} />;
      case 'routine':
        return <RoutineBuilder routine={routine} setRoutine={setRoutine} compact={userSettings.compactRoutine} onBack={() => navigateTo('dashboard')} />;
      case 'library':
        return <NctbLibrary onBack={() => navigateTo('dashboard')} />;
      case 'notes':
        return <PersonalNotes notes={notes} setNotes={setNotes} onBack={() => navigateTo('dashboard')} userSettings={userSettings} />;
      case 'ai':
        return <AIAssistant userSettings={userSettings} onBack={() => navigateTo('dashboard')} />;
      case 'analytics':
        return <StudyAnalytics activities={activities} routine={routine} userSettings={userSettings} onBack={() => navigateTo('dashboard')} />;
      case 'settings':
        return <SettingsView theme={theme} setTheme={setTheme} userSettings={userSettings} setUserSettings={setUserSettings} onBack={() => navigateTo('dashboard')} />;
      default:
        return <Dashboard activities={activities} routine={routine} onNavigate={navigateTo} userSettings={userSettings} />;
    }
  };

  // Map settings font size to actual CSS pixels
  const fontSizeMap = {
    small: '14px',
    medium: '16px',
    large: '19px'
  };

  return (
    <div 
      className={`min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200 ${userSettings.language === 'ar' ? 'font-arabic' : ''}`}
      style={{ 
        fontFamily: userSettings.fontFamily === 'Inter' ? `'Inter', 'Noto Sans Bengali', sans-serif` : userSettings.fontFamily,
        fontSize: fontSizeMap[userSettings.fontSize] || '16px'
      }}
    >
      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </main>
    </div>
  );
};

export default App;
