
import React, { useEffect } from 'react';
import { Course } from '../types';
import Accordion from './Accordion';
import { CheckCircle, MessageSquare, Play, Shield, Globe, Award, User } from 'lucide-react';

interface CourseDetailsProps {
  course: Course;
}

const CourseDetails: React.FC<CourseDetailsProps> = ({ course }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [course]);

  const handleEnroll = () => {
    const message = encodeURIComponent(`আমি "${course.title}" কোর্সে ভর্তি হতে চাই।`);
    // Ideally settings should be passed, but using default or global for now
    window.open(`https://wa.me/8801700000000?text=${message}`, '_blank');
  };

  return (
    <div className="bg-gray-50 dark:bg-slate-900 min-h-screen transition-colors">
      {/* Header Banner */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <nav className="flex items-center text-sm text-indigo-400 space-x-2">
              <span className="hover:underline cursor-pointer">কোর্সসমূহ</span>
              <span>/</span>
              <span className="text-white">{course.title}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-black leading-tight">
              {course.title}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              {course.shortDescription}
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center">
                <Globe size={18} className="mr-2 text-indigo-400" />
                <span>বাংলা</span>
              </div>
              <div className="flex items-center">
                <CheckCircle size={18} className="mr-2 text-indigo-400" />
                <span>আপডেটেড ২০২৪</span>
              </div>
              <div className="flex items-center">
                <User size={18} className="mr-2 text-indigo-400" />
                <span>ইন্সট্রাক্টর: {course.instructor}</span>
              </div>
            </div>
          </div>
          
          {/* Top Visual for Mobile */}
          <div className="lg:hidden">
             <div className="aspect-video rounded-xl overflow-hidden shadow-2xl relative">
                <iframe 
                  className="w-full h-full"
                  src={course.videoUrl} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
             </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* What you'll learn */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
              <h2 className="text-2xl font-bold dark:text-white mb-6">এই কোর্সে যা যা শিখবেন</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["প্রফেশনাল লেভেল স্কিল সেট", "রিয়েল লাইফ প্রজেক্ট পোর্টফোলিও", "মার্কেটপ্লেস গাইডলাইন", "লাইফটাইম এক্সেস", "সার্টিফিকেশন সুবিধা", "সাপোর্ট গ্রুপ সাপোর্ট"].map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle size={18} className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 dark:text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-bold dark:text-white">কোর্স কারিকুলাম</h2>
                <span className="text-sm text-gray-500 dark:text-slate-400">
                  {course.modules.length} টি মডিউল • {course.modules.reduce((a, b) => a + b.lessons, 0)} টি লেসন
                </span>
              </div>
              <Accordion modules={course.modules} />
            </div>

            {/* Detailed Description */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold dark:text-white">কোর্স বিস্তারিত</h2>
              <div className="prose prose-indigo dark:prose-invert max-w-none text-gray-700 dark:text-slate-300 leading-loose">
                {course.description}
              </div>
            </div>
          </div>

          {/* Sidebar (Right - Sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl dark:shadow-none border border-gray-100 dark:border-slate-700 overflow-hidden transform transition-all hover:shadow-indigo-100">
              {/* Promo Video (Desktop Only) */}
              <div className="hidden lg:block aspect-video bg-gray-900 relative">
                <iframe 
                  className="w-full h-full"
                  src={course.videoUrl} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>

              <div className="p-8 space-y-6">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">৳{course.price.toLocaleString('bn-BD')}</span>
                  <span className="text-lg text-gray-400 dark:text-slate-500 line-through">৳৮,০০০</span>
                  <span className="text-sm font-bold text-[#0F62A1] dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">৬০% ছাড়</span>
                </div>

                <button 
                  onClick={handleEnroll}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none hover:shadow-indigo-300 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center text-lg"
                >
                  এখনই এনরোল করুন
                </button>

                <p className="text-xs text-center text-gray-400 dark:text-slate-500">৩০ দিন মানি ব্যাক গ্যারান্টি</p>

                <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-slate-700">
                  <h4 className="font-bold text-gray-900 dark:text-white">এই কোর্সে যা যা থাকছে:</h4>
                  {[
                    { icon: <Play size={16} />, text: '৮০+ ঘন্টার ভিডিও কনটেন্ট' },
                    { icon: <Shield size={16} />, text: 'লাইফটাইম এক্সেস' },
                    { icon: <MessageSquare size={16} />, text: 'প্রাইভেট ফোরাম এক্সেস' },
                    { icon: <Award size={16} />, text: 'কোর্স শেষে সার্টিফিকেট' }
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600 dark:text-slate-400">
                      <span className="text-indigo-600 dark:text-blue-400 mr-3">{feat.icon}</span>
                      <span>{feat.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] transition-colors">
        <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
          <div className="flex flex-col">
             <span className="text-xs text-gray-400 dark:text-slate-500 font-bold uppercase">কোর্স ফি</span>
             <span className="text-2xl font-bold text-gray-900 dark:text-white">৳{course.price.toLocaleString('bn-BD')}</span>
          </div>
          <button 
            onClick={handleEnroll}
            className="flex-grow bg-[#0F62A1] text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none text-center"
          >
            এখনই ভর্তি হোন
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
