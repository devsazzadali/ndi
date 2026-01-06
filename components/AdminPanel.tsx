
import React, { useState } from 'react';
import { Course, Module, SiteSettings } from '../types';
import { Plus, Trash2, Edit3, Eye, EyeOff, Save, Sparkles, X, ChevronRight, GripVertical, Settings, LayoutGrid, Lock, ShieldCheck } from 'lucide-react';
import { generateCourseOutline } from '../services/geminiService';

interface AdminPanelProps {
  courses: Course[];
  settings: SiteSettings;
  onSaveCourses: (courses: Course[]) => void;
  onSaveSettings: (settings: SiteSettings) => void;
  isLoggedIn: boolean;
  onLogin: (password: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ courses, settings, onSaveCourses, onSaveSettings, isLoggedIn, onLogin }) => {
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'COURSES' | 'SETTINGS'>('COURSES');
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [localSettings, setLocalSettings] = useState<SiteSettings>(settings);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin' || password === '123') {
      onLogin(password);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6 bg-gray-50 dark:bg-slate-900 transition-colors">
        <div className="w-full max-w-md bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] shadow-2xl shadow-blue-100 dark:shadow-none border border-gray-100 dark:border-slate-700 animate-in fade-in zoom-in duration-500">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/30 rounded-3xl flex items-center justify-center text-[#0F62A1] dark:text-blue-400 mx-auto mb-6">
              <Lock size={40} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">অ্যাডমিন লগইন</h2>
            <p className="text-gray-500 dark:text-slate-400 font-bold">এগিয়ে যেতে পাসওয়ার্ড প্রদান করুন</p>
          </div>
          
          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-widest">পাসওয়ার্ড</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`w-full border ${loginError ? 'border-red-500' : 'border-gray-100 dark:border-slate-700'} bg-gray-50 dark:bg-slate-900 rounded-2xl px-6 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none transition-all`}
                autoFocus
              />
              {loginError && <p className="text-xs font-bold text-red-500">ভুল পাসওয়ার্ড, আবার চেষ্টা করুন।</p>}
            </div>
            
            <button 
              type="submit"
              className="w-full bg-[#0F62A1] hover:bg-blue-800 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-100 dark:shadow-none transition-all hover:-translate-y-1 active:translate-y-0"
            >
              প্রবেশ করুন
            </button>
            <p className="text-center text-xs text-gray-400 dark:text-slate-500 font-bold">NDI সিকিউর অ্যাডমিন পোর্টাল</p>
          </form>
        </div>
      </div>
    );
  }

  const handleDeleteCourse = (id: string) => {
    if (confirm('আপনি কি নিশ্চিত যে এই কোর্সটি ডিলিট করতে চান?')) {
      onSaveCourses(courses.filter(c => c.id !== id));
    }
  };

  const handleToggleVisibility = (id: string) => {
    onSaveCourses(courses.map(c => c.id === id ? { ...c, isVisible: !c.isVisible } : c));
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse({ ...course });
  };

  const handleAddNewCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      title: 'নতুন কোর্স',
      description: '',
      shortDescription: '',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      level: 'Beginner',
      price: 0,
      modules: [],
      isVisible: false,
      instructor: 'নাহিদ হাসান'
    };
    setEditingCourse(newCourse);
  };

  const handleSaveEdit = () => {
    if (!editingCourse) return;
    const exists = courses.find(c => c.id === editingCourse.id);
    if (exists) {
      onSaveCourses(courses.map(c => c.id === editingCourse.id ? editingCourse : c));
    } else {
      onSaveCourses([...courses, editingCourse]);
    }
    setEditingCourse(null);
  };

  const handleSaveSettings = () => {
    onSaveSettings(localSettings);
    alert('সেটিংস সফলভাবে সেভ করা হয়েছে।');
  };

  const generateWithAi = async () => {
    if (!editingCourse || !editingCourse.title) {
      alert('প্রথমে কোর্সের টাইটেল দিন।');
      return;
    }
    setIsAiLoading(true);
    const outline = await generateCourseOutline(editingCourse.title);
    if (outline) {
      const newModules: Module[] = outline.map((m: any, i: number) => ({
        id: `ai-${Date.now()}-${i}`,
        title: m.title,
        lessons: m.lessons,
        description: m.description,
        isLocked: i > 0
      }));
      setEditingCourse({ ...editingCourse, modules: newModules });
    } else {
      alert('AI আউটলাইন তৈরি করতে ব্যর্থ হয়েছে। আপনার API Key চেক করুন।');
    }
    setIsAiLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">অ্যাডমিন কন্ট্রোল সেন্টার</h1>
          <p className="text-gray-500 dark:text-slate-400 font-bold">ইন্সটিটিউটের সকল তথ্য এখান থেকে ম্যানেজ করুন</p>
        </div>
        <div className="flex bg-gray-100 dark:bg-slate-800 p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('COURSES')}
            className={`flex items-center px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'COURSES' ? 'bg-white dark:bg-slate-700 shadow-sm text-[#0F62A1] dark:text-blue-400' : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200'}`}
          >
            <LayoutGrid size={18} className="mr-2" /> কোর্সসমূহ
          </button>
          <button 
            onClick={() => setActiveTab('SETTINGS')}
            className={`flex items-center px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'SETTINGS' ? 'bg-white dark:bg-slate-700 shadow-sm text-[#0F62A1] dark:text-blue-400' : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200'}`}
          >
            <Settings size={18} className="mr-2" /> ওয়েবসাইট সেটিংস
          </button>
        </div>
      </div>

      {activeTab === 'COURSES' ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button 
              onClick={handleAddNewCourse}
              className="bg-[#0F62A1] hover:bg-blue-800 text-white px-8 py-4 rounded-2xl font-black flex items-center transition-all shadow-xl shadow-blue-100 dark:shadow-none"
            >
              <Plus size={20} className="mr-2" /> নতুন কোর্স যোগ করুন
            </button>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-[2rem] shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[800px]">
                <thead className="bg-gray-50/50 dark:bg-slate-900/50 border-b border-gray-100 dark:border-slate-700">
                  <tr>
                    <th className="px-8 py-6 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">কোর্স নাম</th>
                    <th className="px-8 py-6 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider text-center">মডিউল</th>
                    <th className="px-8 py-6 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider">মূল্য</th>
                    <th className="px-8 py-6 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider text-center">অবস্থা</th>
                    <th className="px-8 py-6 text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider text-right">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-slate-700">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center">
                          <img src={course.thumbnail} className="w-14 h-14 rounded-2xl object-cover mr-4 shadow-sm" />
                          <div>
                            <div className="font-black text-gray-900 dark:text-white">{course.title}</div>
                            <div className="text-xs text-[#0F62A1] dark:text-blue-400 font-bold uppercase tracking-tight">{course.level}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="bg-blue-50 dark:bg-blue-900/30 text-[#0F62A1] dark:text-blue-400 px-3 py-1 rounded-full text-xs font-black">
                          {course.modules.length} টি
                        </span>
                      </td>
                      <td className="px-8 py-6 font-black text-lg text-gray-900 dark:text-white">৳{course.price.toLocaleString('bn-BD')}</td>
                      <td className="px-8 py-6 text-center">
                        <button 
                          onClick={() => handleToggleVisibility(course.id)}
                          className={`flex items-center mx-auto px-4 py-1.5 rounded-full text-xs font-black transition-all ${course.isVisible ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-400'}`}
                        >
                          {course.isVisible ? <Eye size={12} className="mr-1.5" /> : <EyeOff size={12} className="mr-1.5" />}
                          {course.isVisible ? 'পাবলিশড' : 'ড্রাফট'}
                        </button>
                      </td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button 
                          onClick={() => handleEditCourse(course)}
                          className="p-3 text-[#0F62A1] dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-slate-700 rounded-2xl transition-all"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteCourse(course.id)}
                          className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Settings Tab */
        <div className="bg-white dark:bg-slate-800 rounded-[2rem] p-10 shadow-sm border border-gray-100 dark:border-slate-700 space-y-10 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase">WhatsApp নাম্বার</label>
              <input 
                type="text" 
                value={localSettings.whatsappNumber}
                onChange={e => setLocalSettings({...localSettings, whatsappNumber: e.target.value})}
                className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase">Facebook Page লিঙ্ক</label>
              <input 
                type="text" 
                value={localSettings.facebookUrl}
                onChange={e => setLocalSettings({...localSettings, facebookUrl: e.target.value})}
                className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-700 pb-2">সেকশন ভিজিবিলিটি</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'জব সেকশন', key: 'showJobSection' },
                { label: 'এজেন্সি সেকশন', key: 'showAgencySection' },
                { label: 'মোটিভেশন সেকশন', key: 'showMotivationSection' }
              ].map((s) => (
                <div key={s.key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-700">
                  <span className="font-bold text-gray-700 dark:text-slate-300">{s.label}</span>
                  <button 
                    onClick={() => setLocalSettings({...localSettings, [s.key]: !localSettings[s.key as keyof SiteSettings]})}
                    className={`w-12 h-6 rounded-full relative transition-all ${localSettings[s.key as keyof SiteSettings] ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-600'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${localSettings[s.key as keyof SiteSettings] ? 'left-7' : 'left-1'}`}></div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
             <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 dark:text-slate-300">মোটিভেশন টাইটেল</label>
                <input 
                  type="text" 
                  value={localSettings.motivationTitle}
                  onChange={e => setLocalSettings({...localSettings, motivationTitle: e.target.value})}
                  className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0F62A1]"
                />
             </div>
             <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 dark:text-slate-300">মোটিভেশন টেক্সট</label>
                <textarea 
                  rows={3}
                  value={localSettings.motivationText}
                  onChange={e => setLocalSettings({...localSettings, motivationText: e.target.value})}
                  className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0F62A1]"
                ></textarea>
             </div>
             <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 dark:text-slate-300">জব অপরচুনিটি টেক্সট</label>
                <textarea 
                  rows={3}
                  value={localSettings.jobOpportunityText}
                  onChange={e => setLocalSettings({...localSettings, jobOpportunityText: e.target.value})}
                  className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-[#0F62A1]"
                ></textarea>
             </div>
          </div>

          <div className="pt-6 border-t border-gray-100 dark:border-slate-700 flex justify-end">
            <button 
              onClick={handleSaveSettings}
              className="bg-[#0F62A1] hover:bg-blue-800 text-white px-12 py-4 rounded-2xl font-black shadow-xl shadow-blue-100 dark:shadow-none transition-all flex items-center"
            >
              <Save size={20} className="mr-2" /> সব সেটিংস সেভ করুন
            </button>
          </div>
        </div>
      )}

      {/* Course Edit Modal */}
      {editingCourse && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10">
              <h2 className="text-2xl font-black text-gray-900 dark:text-white">কোর্স এডিট করুন</h2>
              <button onClick={() => setEditingCourse(null)} className="p-3 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-2xl transition-colors text-gray-500">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-10 overflow-y-auto space-y-10">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">কোর্সের নাম</label>
                  <input 
                    type="text" 
                    value={editingCourse.title}
                    onChange={e => setEditingCourse({...editingCourse, title: e.target.value})}
                    className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">কোর্স লেভেল</label>
                  <select 
                    value={editingCourse.level}
                    onChange={e => setEditingCourse({...editingCourse, level: e.target.value as any})}
                    className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none appearance-none"
                  >
                    <option value="Beginner">নবীন</option>
                    <option value="Intermediate">মধ্যম</option>
                    <option value="Advanced">উন্নত</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">মূল্য (টাকা)</label>
                  <input 
                    type="number" 
                    value={editingCourse.price}
                    onChange={e => setEditingCourse({...editingCourse, price: Number(e.target.value)})}
                    className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">YouTube এমবেড লিঙ্ক</label>
                  <input 
                    type="text" 
                    value={editingCourse.videoUrl}
                    onChange={e => setEditingCourse({...editingCourse, videoUrl: e.target.value})}
                    className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">শর্ট বর্ণনা</label>
                <input 
                  type="text" 
                  value={editingCourse.shortDescription}
                  onChange={e => setEditingCourse({...editingCourse, shortDescription: e.target.value})}
                  className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 dark:text-slate-300 uppercase tracking-wider">বিস্তারিত বর্ণনা</label>
                <textarea 
                  rows={4}
                  value={editingCourse.description}
                  onChange={e => setEditingCourse({...editingCourse, description: e.target.value})}
                  className="w-full border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 rounded-2xl px-5 py-4 font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0F62A1] outline-none"
                ></textarea>
              </div>

              {/* Module Section */}
              <div className="space-y-6 pt-10 border-t border-gray-100 dark:border-slate-700">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white">কোর্স সিলেবাস (মডিউল)</h3>
                  <button 
                    onClick={generateWithAi}
                    disabled={isAiLoading}
                    className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 hover:bg-purple-200 px-6 py-2.5 rounded-2xl font-black flex items-center transition-all disabled:opacity-50"
                  >
                    <Sparkles size={18} className="mr-2" /> 
                    {isAiLoading ? 'তৈরি হচ্ছে...' : 'AI সিলেবাস জেনারেটর'}
                  </button>
                </div>

                <div className="space-y-6">
                  {editingCourse.modules.map((module, index) => (
                    <div key={module.id} className="bg-gray-50 dark:bg-slate-900 p-6 rounded-[1.5rem] border border-gray-100 dark:border-slate-700 flex gap-6">
                      <div className="mt-2 text-gray-300 dark:text-slate-600">
                        <GripVertical size={20} />
                      </div>
                      <div className="flex-grow grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="md:col-span-2 space-y-1">
                          <label className="text-[10px] font-black uppercase text-gray-400">মডিউল টাইটেল</label>
                          <input 
                            type="text"
                            value={module.title}
                            onChange={e => {
                              const newModules = [...editingCourse.modules];
                              newModules[index].title = e.target.value;
                              setEditingCourse({...editingCourse, modules: newModules});
                            }}
                            className="w-full border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-[#0F62A1] bg-white dark:bg-slate-800"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-gray-400">লেসন সংখ্যা</label>
                          <input 
                            type="number"
                            value={module.lessons}
                            onChange={e => {
                              const newModules = [...editingCourse.modules];
                              newModules[index].lessons = Number(e.target.value);
                              setEditingCourse({...editingCourse, modules: newModules});
                            }}
                            className="w-full border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-2.5 font-bold text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-[#0F62A1] bg-white dark:bg-slate-800"
                          />
                        </div>
                        <div className="flex items-end justify-center">
                          <button 
                            onClick={() => {
                              const newModules = [...editingCourse.modules];
                              newModules[index].isLocked = !newModules[index].isLocked;
                              setEditingCourse({...editingCourse, modules: newModules});
                            }}
                            className={`p-2.5 rounded-xl mr-2 transition-all ${module.isLocked ? 'text-gray-400 bg-gray-100 dark:bg-slate-700' : 'text-[#0F62A1] dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30'}`}
                          >
                            <Eye size={18} />
                          </button>
                          <button 
                            onClick={() => setEditingCourse({
                              ...editingCourse,
                              modules: editingCourse.modules.filter(m => m.id !== module.id)
                            })}
                            className="p-2.5 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => {
                      const newModule: Module = { id: Date.now().toString(), title: 'নতুন মডিউল', lessons: 1, description: '', isLocked: true };
                      setEditingCourse({ ...editingCourse, modules: [...editingCourse.modules, newModule] });
                    }}
                    className="w-full border-2 border-dashed border-gray-200 dark:border-slate-700 hover:border-[#0F62A1] text-gray-400 dark:text-slate-600 hover:text-[#0F62A1] font-black py-5 rounded-[1.5rem] transition-all flex items-center justify-center bg-gray-50/50 dark:bg-slate-900/30"
                  >
                    <Plus size={20} className="mr-2" /> নতুন মডিউল যোগ করুন
                  </button>
                </div>
              </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-900/50 flex justify-end space-x-6">
              <button 
                onClick={() => setEditingCourse(null)}
                className="px-8 py-3 font-black text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                বাতিল
              </button>
              <button 
                onClick={handleSaveEdit}
                className="bg-[#0F62A1] hover:bg-blue-800 text-white px-12 py-3 rounded-2xl font-black shadow-xl shadow-blue-100 dark:shadow-none transition-all"
              >
                সেভ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
