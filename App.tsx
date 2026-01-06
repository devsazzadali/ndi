
import React, { useState, useEffect } from 'react';
import { Course, View, SiteSettings } from './types';
import { INITIAL_COURSES, DEFAULT_SETTINGS } from './constants';
import Layout from './components/Layout';
import CourseCard from './components/CourseCard';
import CourseDetails from './components/CourseDetails';
import AdminPanel from './components/AdminPanel';
import { JobOpportunity, Motivation, AgencyInfo, WhyChooseNDI, LearningProcess, WhatsAppCTA, PartnerNetwork, Statistics } from './components/Sections';
import { Search, ArrowRight, Laptop, Globe, Smartphone, ShieldCheck, Zap, Heart, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('ndi_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('ndi_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('ndi_theme');
    return saved === 'dark';
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('ndi_admin_auth') === 'true';
  });
  
  const [view, setView] = useState<View>('HOME');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Hash-based hidden routing for admin access
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setView('ADMIN');
      } else if (window.location.hash === '#agency') {
        setView('AGENCY');
      } else if (window.location.hash === '' || window.location.hash === '#home') {
        setView('HOME');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('ndi_courses', JSON.stringify(courses));
    localStorage.setItem('ndi_settings', JSON.stringify(settings));
    localStorage.setItem('ndi_theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('ndi_admin_auth', isAdminLoggedIn ? 'true' : 'false');

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [courses, settings, isDarkMode, isAdminLoggedIn]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleAdminLogin = (password: string) => {
    if (password === 'admin' || password === '123') {
      setIsAdminLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setView('HOME');
    window.location.hash = '';
  };

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setView('DETAILS');
    window.scrollTo(0,0);
  };

  const visibleCourses = courses.filter(c => 
    c.isVisible && c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout 
      currentView={view} 
      onViewChange={(v) => {
        setView(v);
        window.location.hash = v.toLowerCase();
      }} 
      settings={settings}
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
      isAdmin={isAdminLoggedIn}
      onLogout={handleLogout}
    >
      {view === 'HOME' && (
        <div className="animate-in fade-in duration-1000">
          {/* 1. Coursera-Style Hero Section */}
          <section className="relative bg-white dark:bg-slate-900 pt-20 pb-28 overflow-hidden transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="lg:w-3/5 space-y-10">
                  <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white leading-[1.15] tracking-tight">
                    নিজের পায়ে দাঁড়ান, <br /> 
                    <span className="text-[#0056D2] dark:text-blue-400">বিশ্বমানের স্কিল</span> নিয়ে।
                  </h1>
                  <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-400 max-w-2xl leading-relaxed font-medium">
                    Next Digital Institute (NDI) আপনাকে দিচ্ছে আধুনিক প্রযুক্তির সঠিক শিক্ষা। বাস্তব প্রজেক্ট এবং ফ্রিল্যান্সিং গাইডলাইন নিয়ে আজই শুরু করুন আপনার যাত্রা।
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                    <button 
                      onClick={() => document.getElementById('courses')?.scrollIntoView({behavior: 'smooth'})}
                      className="w-full sm:w-auto px-10 py-5 bg-[#0056D2] text-white rounded font-black text-lg shadow-xl shadow-blue-100 dark:shadow-none hover:bg-[#00419e] transition-all transform hover:-translate-y-1"
                    >
                      ফ্রি শুরু করুন
                    </button>
                    <div className="text-[#0056D2] dark:text-blue-400 font-bold flex items-center cursor-pointer hover:underline">
                      কোর্সগুলো দেখুন <ArrowRight size={20} className="ml-2" />
                    </div>
                  </div>

                  <div className="pt-8 text-sm font-bold text-gray-400 uppercase tracking-widest">
                    ৫০০০+ শিক্ষার্থী ইতিমধ্যেই সফল
                  </div>
                </div>

                <div className="lg:w-2/5 relative hidden lg:block">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                      alt="Student Learning" 
                      className="rounded-2xl shadow-2xl relative z-10 border border-gray-100 dark:border-slate-800"
                    />
                    <div className="absolute -bottom-10 -left-10 bg-[#0056D2] text-white p-8 rounded-2xl shadow-2xl z-20 animate-bounce duration-[3000ms]">
                       <div className="text-3xl font-black mb-1">১০০%</div>
                       <div className="text-xs font-bold uppercase tracking-wider">বাস্তব প্রজেক্ট ভিত্তিক শিক্ষা</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <PartnerNetwork />
          <section id="courses" className="py-24 bg-white dark:bg-slate-900 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="space-y-4">
                  <h4 className="text-[#0056D2] dark:text-blue-400 font-black uppercase tracking-widest text-sm">জনপ্রিয় কোর্সসমূহ</h4>
                  <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white">আপনার শেখার যাত্রা শুরু করুন</h2>
                </div>
                <button className="text-[#0056D2] dark:text-blue-400 font-bold hover:underline flex items-center">
                  সবগুলো কোর্স দেখুন <ArrowRight size={18} className="ml-2" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {visibleCourses.length > 0 ? (
                  visibleCourses.map((course) => (
                    <CourseCard 
                      key={course.id} 
                      course={course} 
                      onClick={handleCourseClick}
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center">
                    <p className="text-xl text-gray-400 dark:text-slate-500 font-bold">দুঃখিত, কোনো কোর্স খুঁজে পাওয়া যায়নি।</p>
                  </div>
                )}
              </div>
            </div>
          </section>
          <Statistics />
          <LearningProcess />
          <WhyChooseNDI />
          <Motivation settings={settings} />
          <JobOpportunity settings={settings} />
          <AgencyInfo settings={settings} onViewChange={(v: View) => { setView(v); window.location.hash = v.toLowerCase(); }} />
          <WhatsAppCTA settings={settings} />
        </div>
      )}

      {view === 'AGENCY' && (
        <div className="animate-in fade-in duration-700 bg-white dark:bg-slate-950 transition-colors">
          {/* Agency Hero */}
          <section className="pt-32 pb-24 bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
              <div className="inline-flex items-center bg-[#0056D2] text-white px-5 py-2 rounded-lg font-black text-sm uppercase tracking-widest animate-bounce">
                WebTurex Agency
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white leading-[1.1] tracking-tighter">
                আমরা আপনার আইডিয়াক <br /> <span className="text-[#0056D2]">বাস্তবে রূপান্তর করি।</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-400 max-w-4xl mx-auto font-medium leading-relaxed">
                {settings.agencyText} ইন্টারন্যাশনাল স্ট্যান্ডার্ড অনুযায়ী হাই-এন্ড ওয়েব এবং ডিজিটাল সল্যুশন নিয়ে আমরা কাজ করছি বিশ্বজুড়ে।
              </p>
              <div className="flex justify-center gap-6">
                <button 
                  onClick={() => window.open(`https://wa.me/${settings.whatsappNumber}`, '_blank')}
                  className="px-10 py-5 bg-[#0056D2] text-white rounded-xl font-black text-xl shadow-2xl hover:bg-[#00419e] transition-all"
                >
                  প্রজেক্ট শুরু করুন
                </button>
                <button className="px-10 py-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 rounded-xl font-black text-xl hover:bg-gray-50 transition-all">
                  পোর্টফোলিও দেখুন
                </button>
              </div>
            </div>
          </section>

          {/* Agency Services */}
          <section className="py-24 bg-white dark:bg-slate-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-20 space-y-4">
                <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">আমাদের দক্ষতাসমূহ</h2>
                <p className="text-gray-500 dark:text-slate-400 font-bold uppercase tracking-widest text-sm">ডিজিটাল যুগের সকল সল্যুশন এক জায়গায়</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {[
                  { icon: <Laptop />, title: "Custom Web Development", desc: "আমরা আপনার ব্যবসার জন্য আধুনিক এবং রেসপন্সিভ ওয়েবসাইট তৈরি করি যা আপনার ব্র্যান্ডের মান বৃদ্ধি করে।" },
                  { icon: <Globe />, title: "Digital Marketing Strategy", desc: "টার্গেটেড অডিয়েন্সের কাছে পৌঁছাতে এবং সেলস বাড়াতে আমরা দিচ্ছি কার্যকর ডিজিটাল মার্কেটিং সল্যুশন।" },
                  { icon: <Smartphone />, title: "UI/UX & App Design", desc: "ব্যবহারকারীর অভিজ্ঞতাকে আরও সহজ ও আকর্ষণীয় করতে আমরা প্রদান করি প্রিমিয়াম ডিজাইন সার্ভিস।" },
                  { icon: <ShieldCheck />, title: "Cyber Security & Audit", desc: "আপনার অনলাইন অ্যাসেট সুরক্ষিত রাখতে আমরা প্রদান করি সিকিউরিটি অডিট এবং প্রোটেকশন সার্ভিস।" },
                  { icon: <Zap />, title: "Performance Optimization", desc: "ধীরগতির ওয়েবসাইটকে দ্রুত করতে এবং এসইও র‍্যাঙ্ক বাড়াতে আমরা স্পিড অপ্টিমাইজেশন নিয়ে কাজ করি।" },
                  { icon: <Heart />, title: "Brand Identity Design", desc: "লোগো ডিজাইন থেকে শুরু করে পূর্ণাঙ্গ ব্র্যান্ডিং সল্যুশন যা আপনার ব্যবসাকে অন্যদের থেকে আলাদা করবে।" }
                ].map((s, i) => (
                  <div key={i} className="group p-10 bg-gray-50 dark:bg-slate-900 rounded-3xl border border-transparent hover:border-[#0056D2] hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-2xl">
                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-[#0056D2] dark:text-blue-400 mb-8 shadow-sm group-hover:bg-[#0056D2] group-hover:text-white transition-all">
                      {React.cloneElement(s.icon as React.ReactElement, { size: 32 })}
                    </div>
                    <h3 className="text-2xl font-black mb-4 dark:text-white leading-tight">{s.title}</h3>
                    <p className="text-gray-500 dark:text-slate-400 font-medium leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Agency Why Us */}
          <section className="py-24 bg-gray-50 dark:bg-slate-900 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=800" 
                  alt="Agency Working" 
                  className="rounded-[3rem] shadow-2xl border-8 border-white dark:border-slate-800"
                />
              </div>
              <div className="space-y-10">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">কেন WebTurex?</h2>
                <div className="space-y-6">
                  {[
                    "১০ বছরেরও বেশি ইন্ডাস্ট্রিয়াল অভিজ্ঞতা",
                    "৫০০+ সফল গ্লোবাল প্রজেক্ট ডেলিভারি",
                    "২৪/৭ ক্লায়েন্ট সাপোর্ট সিস্টেম",
                    "লেটেস্ট টেকনোলজি এবং সিকিউরিটি স্ট্যান্ডার্ড"
                  ].map((t, i) => (
                    <div key={i} className="flex items-center text-xl font-bold text-gray-700 dark:text-slate-300">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white mr-4 flex-shrink-0">✓</div>
                      {t}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => window.open(`https://wa.me/${settings.whatsappNumber}`, '_blank')}
                  className="flex items-center gap-4 bg-[#0056D2] text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-[#00419e] transition-all"
                >
                  <MessageCircle /> কনসাল্টেশন নিন
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {view === 'DETAILS' && selectedCourse && (
        <CourseDetails course={selectedCourse} />
      )}

      {view === 'ADMIN' && (
        <AdminPanel 
          courses={courses} 
          settings={settings}
          onSaveCourses={setCourses} 
          onSaveSettings={setSettings}
          isLoggedIn={isAdminLoggedIn}
          onLogin={handleAdminLogin}
        />
      )}
    </Layout>
  );
};

export default App;
