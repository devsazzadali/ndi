
import React from 'react';
import { View, SiteSettings } from '../types';
import { BookOpen, User, MessageCircle, Facebook, Moon, Sun, LogOut, ChevronDown, Search } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onViewChange: (view: View) => void;
  settings: SiteSettings;
  isDarkMode: boolean;
  toggleTheme: () => void;
  isAdmin: boolean;
  onLogout?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  onViewChange, 
  settings, 
  isDarkMode, 
  toggleTheme, 
  isAdmin, 
  onLogout 
}) => {
  return (
    <div className={`min-h-screen flex flex-col selection:bg-indigo-100 dark:selection:bg-indigo-900 ${isDarkMode ? 'dark' : ''}`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-8">
              <div 
                className="flex items-center cursor-pointer group"
                onClick={() => onViewChange('HOME')}
              >
                <div className="bg-[#0056D2] p-2 rounded-lg text-white mr-3 shadow-md shadow-blue-200 dark:shadow-none transition-transform group-hover:scale-105">
                  <BookOpen size={24} />
                </div>
                <div className="hidden sm:block">
                  <span className="text-2xl font-black text-[#0056D2] dark:text-blue-500 tracking-tighter">
                    NDI
                  </span>
                </div>
              </div>

              {/* Coursera-style Explore Button */}
              <button className="hidden lg:flex items-center space-x-2 bg-[#0056D2] hover:bg-[#00419e] text-white px-5 py-2.5 rounded-md font-bold transition-all">
                <span>এক্সপ্লোর</span>
                <ChevronDown size={18} />
              </button>

              {/* Search Bar */}
              <div className="hidden xl:flex items-center relative group">
                <input 
                  type="text" 
                  placeholder="কি শিখতে চান?" 
                  className="w-80 pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-slate-800 border border-transparent focus:border-[#0056D2] rounded-full text-sm font-medium outline-none transition-all"
                />
                <Search className="absolute left-3.5 text-gray-400 group-focus-within:text-[#0056D2]" size={16} />
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              {/* Admin button removed as per request for hidden access */}
              {['HOME', 'AGENCY'].map((v) => (
                <button 
                  key={v}
                  onClick={() => onViewChange(v as View)}
                  className={`text-sm font-bold transition-all relative py-2 ${
                    currentView === v 
                      ? 'text-[#0056D2] dark:text-blue-400' 
                      : 'text-gray-600 dark:text-slate-400 hover:text-[#0056D2] dark:hover:text-blue-400'
                  }`}
                >
                  {v === 'HOME' && 'হোম'}
                  {v === 'AGENCY' && 'এজেন্সি'}
                </button>
              ))}
              
              <div className="h-6 w-px bg-gray-200 dark:bg-slate-800"></div>

              {/* Theme Toggle Button */}
              <button 
                onClick={toggleTheme}
                className="p-2 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {isAdmin && currentView === 'ADMIN' ? (
                <div className="flex items-center bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg border border-blue-100 dark:border-blue-800">
                  <span className="text-xs font-black dark:text-white mr-3">অ্যাডমিন</span>
                  <button 
                    onClick={onLogout}
                    className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <button className="text-[#0056D2] dark:text-blue-400 font-bold text-sm hover:underline">
                  লগইন
                </button>
              )}
              
              <button className="bg-[#0056D2] hover:bg-[#00419e] text-white px-6 py-2.5 rounded-md font-bold text-sm transition-all shadow-lg shadow-blue-100 dark:shadow-none">
                ফ্রি জয়েন করুন
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center space-x-4">
              <button onClick={toggleTheme} className="p-2 text-gray-500 dark:text-slate-400">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <User size={24} className="text-[#0056D2] dark:text-blue-400" />
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow dark:bg-slate-900 transition-colors">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 text-gray-900 dark:text-white pt-20 pb-10 border-t border-gray-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="bg-[#0056D2] p-2 rounded-lg mr-3">
                  <BookOpen size={24} className="text-white" />
                </div>
                <span className="text-2xl font-black text-[#0056D2]">Next Digital Institute</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 max-w-sm text-lg leading-relaxed">
                আপনার ডিজিটাল ক্যারিয়ারের বিশ্বস্ত সহযোগী। Coursera-এর মতো মানসম্পন্ন শিক্ষা এখন আপনার হাতের নাগালে।
              </p>
              <div className="flex space-x-4 mt-8">
                <a href={settings.facebookUrl} target="_blank" className="p-3 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-[#0056D2] hover:text-white transition-all">
                  <Facebook size={20} />
                </a>
                <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" className="p-3 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-green-500 hover:text-white transition-all">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-gray-900 dark:text-white">NDI কোর্সসমূহ</h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400 font-medium text-sm">
                <li><button className="hover:text-[#0056D2] transition-colors">ওয়ার্ডপ্রেস কাস্টমাইজেশন</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">ফ্রন্টএন্ড ডেভেলপমেন্ট</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">বিজনেস ডেভেলপমেন্ট</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">ফ্রিল্যান্সিং গাইড</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-8 text-gray-900 dark:text-white">কমিউনিটি</h4>
              <ul className="space-y-4 text-gray-600 dark:text-gray-400 font-medium text-sm">
                <li><button className="hover:text-[#0056D2] transition-colors">লার্নার্স স্টোরি</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">পার্টনারশিপ</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">ব্লগ</button></li>
                <li><button className="hover:text-[#0056D2] transition-colors">হেল্প সেন্টার</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-bold gap-4">
            <div>&copy; {new Date().getFullYear()} Next Digital Institute. All Rights Reserved.</div>
            <div className="flex space-x-6">
              <button className="hover:underline" onClick={() => window.location.hash = 'admin'}>প্রাইভেসি পলিসি</button>
              <button className="hover:underline">টার্মস অফ সার্ভিস</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
