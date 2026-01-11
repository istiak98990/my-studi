
import React, { useState, useRef } from 'react';
import { Book, Download, ExternalLink, Search, Filter, Upload, Trash2, Globe, FileText, ChevronRight, Home } from 'lucide-react';
import { MOCK_BOOKS } from '../constants';
import { UserBook } from '../types';

interface NctbLibraryProps {
  onBack: () => void;
}

const NctbLibrary: React.FC<NctbLibraryProps> = ({ onBack }) => {
  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('All');
  const [filterVersion, setFilterVersion] = useState<'All' | 'Bangla' | 'English'>('All');
  const [activeTab, setActiveTab] = useState<'nctb' | 'my-books'>('nctb');
  const [userBooks, setUserBooks] = useState<UserBook[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const classes = ['All', 'Class 1-5', 'Class 6', 'Class 7', 'Class 8', 'Class 9-10', 'Class 11-12'];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      const newBook: UserBook = {
        id: Math.random().toString(36).substr(2, 9),
        title: file.name.replace('.pdf', ''),
        category: 'Custom PDF',
        url: URL.createObjectURL(file),
        fileName: file.name,
        addedAt: new Date()
      };
      setUserBooks(prev => [newBook, ...prev]);
    }
  };

  const deleteUserBook = (id: string) => {
    setUserBooks(prev => prev.filter(b => b.id !== id));
  };

  const filteredNctb = MOCK_BOOKS.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase());
    const matchesClass = filterClass === 'All' || book.class === filterClass;
    const matchesVersion = filterVersion === 'All' || book.version === filterVersion;
    return matchesSearch && matchesClass && matchesVersion;
  });

  const filteredUserBooks = userBooks.filter(book => 
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black dark:text-white tracking-tighter uppercase">Resource Library</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage NCTB textbooks and your personal resources.</p>
        </div>
        <div className="flex items-center gap-4">
           <button 
            onClick={onBack}
            className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:bg-slate-50 transition-all text-indigo-600"
          >
            <Home size={24} />
          </button>
          <div className="flex bg-white dark:bg-slate-800 p-1.5 rounded-[1.25rem] border border-slate-200 dark:border-slate-700 shadow-sm">
             <button 
              onClick={() => setActiveTab('nctb')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'nctb' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-indigo-600'}`}
             >
              NCTB Library
             </button>
             <button 
              onClick={() => setActiveTab('my-books')}
              className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'my-books' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-indigo-600'}`}
             >
              My Storage
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <div className="lg:col-span-6 relative">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
          <input 
            type="text" 
            placeholder="Search resources..."
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[1.5rem] pl-16 pr-8 py-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white font-bold"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        {activeTab === 'nctb' ? (
          <>
            <div className="lg:col-span-3 relative">
              <Filter className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <select 
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[1.5rem] pl-16 pr-8 py-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white font-black uppercase tracking-widest text-xs"
              >
                {classes.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="lg:col-span-3 relative">
              <Globe className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <select 
                value={filterVersion}
                onChange={(e) => setFilterVersion(e.target.value as any)}
                className="w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[1.5rem] pl-16 pr-8 py-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white font-black uppercase tracking-widest text-xs"
              >
                <option value="All">All Versions</option>
                <option value="Bangla">Bangla</option>
                <option value="English">English</option>
              </select>
            </div>
          </>
        ) : (
          <div className="lg:col-span-6 flex justify-end">
             <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="application/pdf" className="hidden" />
             <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-[1.5rem] transition-all shadow-xl shadow-indigo-100 font-black uppercase tracking-widest text-sm"
             >
              <Upload size={24} /> Upload PDF
             </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {activeTab === 'nctb' ? (
          filteredNctb.map(book => (
            <div key={book.id} className="bg-white dark:bg-slate-800 rounded-[2rem] border border-slate-200 dark:border-slate-700 overflow-hidden group hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-48 bg-slate-50 dark:bg-slate-900 relative flex items-center justify-center p-10">
                <Book size={64} className="text-indigo-600 dark:text-indigo-400 opacity-20 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-5 right-5">
                   <span className={`text-[10px] px-3 py-1 rounded-lg font-black uppercase tracking-[0.2em] ${book.version === 'Bangla' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {book.version}
                   </span>
                </div>
              </div>
              <div className="p-8">
                <div className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]">{book.class} • {book.subject}</div>
                <h3 className="font-black text-lg mb-6 line-clamp-2 dark:text-white h-14 leading-tight uppercase tracking-tight">{book.title}</h3>
                <a 
                  href={book.downloadUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-slate-100 dark:bg-slate-900 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 text-slate-800 dark:text-slate-200 font-black py-4 rounded-[1.25rem] transition-all uppercase tracking-widest text-xs"
                >
                  <Download size={18} /> Get Resource
                </a>
              </div>
            </div>
          ))
        ) : (
          filteredUserBooks.map(book => (
            <div key={book.id} className="group relative bg-white dark:bg-slate-800 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all">
               <div className="h-16 w-16 bg-rose-100 dark:bg-rose-900/30 rounded-[1.25rem] flex items-center justify-center text-rose-600 mb-6">
                  <FileText size={32} />
               </div>
               <h4 className="font-black text-xl text-slate-800 dark:text-white truncate mb-2 uppercase tracking-tighter">{book.title}</h4>
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Stored on {new Date(book.addedAt).toLocaleDateString()}</p>
               <div className="flex gap-3 mt-8">
                  <button 
                    onClick={() => window.open(book.url)}
                    className="flex-1 flex items-center justify-center gap-2 p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all font-black uppercase tracking-widest text-[10px]"
                  >
                    <ExternalLink size={16} /> Open
                  </button>
                  <button 
                    onClick={() => deleteUserBook(book.id)}
                    className="p-4 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-2xl hover:bg-rose-600 hover:text-white transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NctbLibrary;
