
export type Status = 'Ongoing' | 'Complete';
export type Language = 'en' | 'bn' | 'hi' | 'ar';

export interface Activity {
  id: string;
  text: string;
  timestamp: Date;
  category: string;
  status: Status;
  duration?: number;
}

export interface RoutineItem {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  subject: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  updatedAt: Date;
}

export interface NctbBook {
  id: string;
  title: string;
  class: string;
  version: 'Bangla' | 'English';
  subject: string;
  downloadUrl: string;
}

export interface UserBook {
  id: string;
  title: string;
  category: string;
  url: string;
  fileName: string;
  addedAt: Date;
}

export type Theme = 'light' | 'dark' | 'system';

export interface UserSettings {
  userName: string;
  schoolName: string;
  profileImage?: string;
  defaultCategory: string;
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: string;
  compactRoutine: boolean;
  aiTone: 'formal' | 'friendly' | 'mentor';
  dailyGoalHours: number;
  language: Language;
}

export type NavItem = 'dashboard' | 'logger' | 'routine' | 'library' | 'notes' | 'ai' | 'settings' | 'analytics';
