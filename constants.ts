
import { NctbBook, RoutineItem, Language } from './types';

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const CATEGORIES = ['Study', 'Work', 'Health', 'Personal', 'Other'];

export const COLORS = [
  'bg-blue-100 border-blue-300 text-blue-700',
  'bg-emerald-100 border-emerald-300 text-emerald-700',
  'bg-violet-100 border-violet-300 text-violet-700',
  'bg-amber-100 border-amber-300 text-amber-700',
  'bg-rose-100 border-rose-300 text-rose-700',
  'bg-slate-100 border-slate-300 text-slate-700',
];

export const TRANSLATIONS: Record<Language, any> = {
  en: {
    dashboard: "Dashboard",
    analytics: "Progress",
    logger: "Logger",
    routine: "Routine",
    notes: "SmartDocs",
    ai: "Istiak AI",
    library: "Library",
    settings: "Settings",
    welcome: "Welcome",
    menu: "Menu",
    language: "Language",
    currentTask: "Currently Doing",
    nextSession: "Next Session",
    completed: "Completed",
    features: "Features",
    dailyGoal: "Daily Goal",
    appearance: "Appearance",
    font: "Font Family",
    fontSize: "Font Size",
    profile: "User Profile",
    userName: "Your Name",
    schoolName: "Institution Name",
    profileImage: "Profile Picture",
    uploadImage: "Upload Photo",
    removeImage: "Remove Photo",
    aiTone: "AI Personality",
    compactRoutine: "Compact Routine View"
  },
  bn: {
    dashboard: "ড্যাশবোর্ড",
    analytics: "প্রগ্রেস",
    logger: "লগার",
    routine: "রুটিন",
    notes: "স্মার্ট-ডকস",
    ai: "ইশতিয়াক এআই",
    library: "লিব্রেরি",
    settings: "সেটিংস",
    welcome: "স্বাগতম",
    menu: "মেনু",
    language: "ভাষা",
    currentTask: "বর্তমানে করছেন",
    nextSession: "পরবর্তী সেশন",
    completed: "সম্পন্ন",
    features: "ফিচারসমূহ",
    dailyGoal: "দৈনিক লক্ষ্য",
    appearance: "চেহারা",
    font: "ফন্ট স্টাইল",
    fontSize: "ফন্ট সাইজ",
    profile: "ইউজার প্রোফাইল",
    userName: "আপনার নাম",
    schoolName: "শিক্ষা প্রতিষ্ঠান",
    profileImage: "প্রোফাইল পিকচার",
    uploadImage: "ছবি আপলোড",
    removeImage: "ছবি সরান",
    aiTone: "এআই ব্যক্তিত্ব",
    compactRoutine: "সংক্ষিপ্ত রুটিন ভিউ"
  },
  hi: {
    dashboard: "डैशबोर्ड",
    analytics: "प्रगति",
    logger: "लॉगर",
    routine: "रुटिन",
    notes: "स्मार्ट डॉक्स",
    ai: "इश्तियाक एआई",
    library: "पुस्तकालय",
    settings: "सेटिंग्स",
    welcome: "स्वागत है",
    menu: "मेन्यू",
    language: "भाषा",
    currentTask: "अभी कर रहे हैं",
    nextSession: "अगला सत्र",
    completed: "पूরা हुआ",
    features: "विशेषताएं",
    dailyGoal: "दैनिक लक्ष्य",
    appearance: "दिखावट",
    font: "फ़ॉन्ट शैली",
    fontSize: "फ़ॉन्ट आकार",
    profile: "उपयोगकर्ता प्रोफ़ाइल",
    userName: "आपका नाम",
    schoolName: "संस्थान का नाम",
    profileImage: "प्रोफ़ाइल चित्र",
    uploadImage: "फोटो अपलोड करें",
    removeImage: "फ़ोटो हटाएँ",
    aiTone: "एआई व्यक्तित्व",
    compactRoutine: "कॉम्पैक्ट रूटीन व्यू"
  },
  ar: {
    dashboard: "لوحة القيادة",
    analytics: "التقدم",
    logger: "المسجل",
    routine: "الروتين",
    notes: "مستندات ذكية",
    ai: "اشتياق ذكاء",
    library: "المكتبة",
    settings: "الإعدادات",
    welcome: "مرحباً",
    menu: "القائمة",
    language: "اللغة",
    currentTask: "أقوم به حالياً",
    nextSession: "الجلسة القادمة",
    completed: "مكتمل",
    features: "المميزات",
    dailyGoal: "الهدف اليومي",
    appearance: "المظهر",
    font: "عائلة الخط",
    fontSize: "حجم الخط",
    profile: "ملف تعريف المستخدم",
    userName: "اسمك",
    schoolName: "اسم المؤسسة",
    profileImage: "صورة الملف الشخصي",
    uploadImage: "تحميل الصورة",
    removeImage: "إزالة الصورة",
    aiTone: "شخصية الذكاء الاصطناعي",
    compactRoutine: "عرض روتين مدمج"
  }
};

const nctbBaseUrl = "http://www.nctb.gov.bd/site/page/f48259d4-b74e-48a0-ae28-0951663b4699";

export const MOCK_BOOKS: NctbBook[] = [
  // Class 1-5 (Primary)
  { id: 'c1-bangla', title: 'Amar Bangla Boi (Class 1)', class: 'Class 1-5', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c1-english', title: 'English For Today (Class 1)', class: 'Class 1-5', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c1-math-b', title: 'Prathomik Gonit (Class 1)', class: 'Class 1-5', version: 'Bangla', subject: 'Mathematics', downloadUrl: nctbBaseUrl },
  { id: 'c3-science-b', title: 'Prathomik Biggan (Class 3)', class: 'Class 1-5', version: 'Bangla', subject: 'Science', downloadUrl: nctbBaseUrl },
  { id: 'c5-bgs-b', title: 'Bangladesh O Bisshoporichoy (Class 5)', class: 'Class 1-5', version: 'Bangla', subject: 'Social Science', downloadUrl: nctbBaseUrl },
  { id: 'c5-math-e', title: 'Elementary Mathematics (Class 5)', class: 'Class 1-5', version: 'English', subject: 'Mathematics', downloadUrl: nctbBaseUrl },

  // Class 6
  { id: 'c6-bangla', title: 'Sahitya Konika (Class 6)', class: 'Class 6', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c6-english', title: 'English For Today (Class 6)', class: 'Class 6', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c6-math-b', title: 'Gonit (Class 6)', class: 'Class 6', version: 'Bangla', subject: 'Mathematics', downloadUrl: nctbBaseUrl },
  { id: 'c6-science-b', title: 'Biggan (Class 6)', class: 'Class 6', version: 'Bangla', subject: 'Science', downloadUrl: nctbBaseUrl },
  { id: 'c6-bgs-b', title: 'Bangladesh O Bisshoporichoy (Class 6)', class: 'Class 6', version: 'Bangla', subject: 'BGS', downloadUrl: nctbBaseUrl },
  { id: 'c6-math-e', title: 'Mathematics (Class 6)', class: 'Class 6', version: 'English', subject: 'Mathematics', downloadUrl: nctbBaseUrl },

  // Class 7
  { id: 'c7-bangla', title: 'Saptavarna (Class 7)', class: 'Class 7', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c7-english', title: 'English For Today (Class 7)', class: 'Class 7', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c7-math-b', title: 'Gonit (Class 7)', class: 'Class 7', version: 'Bangla', subject: 'Mathematics', downloadUrl: nctbBaseUrl },
  { id: 'c7-science-b', title: 'Biggan (Class 7)', class: 'Class 7', version: 'Bangla', subject: 'Science', downloadUrl: nctbBaseUrl },

  // Class 8
  { id: 'c8-bangla', title: 'Sahitya Kanika (Class 8)', class: 'Class 8', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c8-english', title: 'English For Today (Class 8)', class: 'Class 8', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c8-math-b', title: 'Gonit (Class 8)', class: 'Class 8', version: 'Bangla', subject: 'Mathematics', downloadUrl: nctbBaseUrl },
  { id: 'c8-science-b', title: 'Biggan (Class 8)', class: 'Class 8', version: 'Bangla', subject: 'Science', downloadUrl: nctbBaseUrl },
  { id: 'c8-math-e', title: 'Mathematics (Class 8)', class: 'Class 8', version: 'English', subject: 'Mathematics', downloadUrl: nctbBaseUrl },

  // Class 9-10
  { id: 'c9-bangla', title: 'Bangla Sahitya (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c9-english', title: 'English For Today (Class 9-10)', class: 'Class 9-10', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c9-math-b', title: 'Sadharon Gonit (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Mathematics', downloadUrl: nctbBaseUrl },
  { id: 'c9-hmath-b', title: 'Ucchataro Gonit (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Higher Math', downloadUrl: nctbBaseUrl },
  { id: 'c9-physics-b', title: 'Podarthabiggan (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Physics', downloadUrl: nctbBaseUrl },
  { id: 'c9-chem-b', title: 'Rosayon (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Chemistry', downloadUrl: nctbBaseUrl },
  { id: 'c9-bio-b', title: 'Jibbiggan (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'Biology', downloadUrl: nctbBaseUrl },
  { id: 'c9-bgs-b', title: 'Bangladesh O Bisshoporichoy (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'BGS', downloadUrl: nctbBaseUrl },
  { id: 'c9-ict-b', title: 'Tottho O Jogajog Projukti (Class 9-10)', class: 'Class 9-10', version: 'Bangla', subject: 'ICT', downloadUrl: nctbBaseUrl },
  { id: 'c9-physics-e', title: 'Physics (Class 9-10)', class: 'Class 9-10', version: 'English', subject: 'Physics', downloadUrl: nctbBaseUrl },
  { id: 'c9-math-e', title: 'Mathematics (Class 9-10)', class: 'Class 9-10', version: 'English', subject: 'Mathematics', downloadUrl: nctbBaseUrl },

  // Class 11-12
  { id: 'c11-bangla-1', title: 'Bangla Sahitya Path (HSC 1st)', class: 'Class 11-12', version: 'Bangla', subject: 'Bangla', downloadUrl: nctbBaseUrl },
  { id: 'c11-english', title: 'English For Today (HSC)', class: 'Class 11-12', version: 'English', subject: 'English', downloadUrl: nctbBaseUrl },
  { id: 'c11-ict-b', title: 'Information and Communication Technology (HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'ICT', downloadUrl: nctbBaseUrl },
  { id: 'c11-physics-1-b', title: 'Podartha Biggan 1st Paper (HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'Physics', downloadUrl: nctbBaseUrl },
  { id: 'c11-chem-1-b', title: 'Rosayon 1st Paper (HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'Chemistry', downloadUrl: nctbBaseUrl },
  { id: 'c11-bio-1-b', title: 'Udbhid Biggan (Biology 1st Paper HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'Biology', downloadUrl: nctbBaseUrl },
  { id: 'c11-math-1-b', title: 'Ucchataro Gonit 1st Paper (HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'Higher Math', downloadUrl: nctbBaseUrl },
  { id: 'c11-acc-1-b', title: 'Hishab Biggan 1st Paper (HSC)', class: 'Class 11-12', version: 'Bangla', subject: 'Accounting', downloadUrl: nctbBaseUrl },
  { id: 'c11-ict-e', title: 'ICT English Version (HSC)', class: 'Class 11-12', version: 'English', subject: 'ICT', downloadUrl: nctbBaseUrl },
];

export const MOCK_ROUTINE: RoutineItem[] = [
  { id: 'r1', day: 'Monday', startTime: '08:00', endTime: '09:30', subject: 'Math Study', color: COLORS[0] },
];
