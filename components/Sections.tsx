
import React from 'react';
import { SiteSettings } from '../types';
import { Briefcase, Rocket, Users, Target, ShieldCheck, HeartPulse, Laptop, Award, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export const PartnerNetwork: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50 dark:bg-slate-950 transition-colors border-y border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-60 dark:opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <p className="text-sm font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest text-center md:text-left">আমরা যাদের সাথে কাজ করছি:</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="text-2xl font-black tracking-tighter text-gray-400">WebTurex</div>
            <div className="text-2xl font-black tracking-tighter text-gray-400">CodeCanvas</div>
            <div className="text-2xl font-black tracking-tighter text-gray-400">DevSquad</div>
            <div className="text-2xl font-black tracking-tighter text-gray-400">DesignDock</div>
            <div className="text-2xl font-black tracking-tighter text-gray-400">FreelanceBD</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Statistics: React.FC = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div>
            <div className="text-5xl font-black text-[#0056D2] dark:text-blue-400 mb-4">৫০০০+</div>
            <p className="text-lg font-bold text-gray-600 dark:text-slate-400">সফল শিক্ষার্থী যারা তাদের ক্যারিয়ার শুরু করেছে</p>
          </div>
          <div>
            <div className="text-5xl font-black text-[#0056D2] dark:text-blue-400 mb-4">১৫০+</div>
            <p className="text-lg font-bold text-gray-600 dark:text-slate-400">বাস্তব প্রজেক্ট ভিত্তিক লেসন এবং রিসোর্স</p>
          </div>
          <div>
            <div className="text-5xl font-black text-[#0056D2] dark:text-blue-400 mb-4">৯৮%</div>
            <p className="text-lg font-bold text-gray-600 dark:text-slate-400">শিক্ষার্থী যারা আমাদের গাইডলাইন নিয়ে সন্তুষ্ট</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhyChooseNDI: React.FC = () => {
  const features = [
    { icon: <Laptop size={32} />, title: "বাস্তব প্রজেক্ট ভিত্তিক শেখা", desc: "আমরা শুধু থিওরি না, সরাসরি প্রজেক্ট করে শেখাই।" },
    { icon: <Rocket size={32} />, title: "ফ্রিল্যান্সিং গাইডলাইন", desc: "মার্কেটপ্লেসে সফল হওয়ার জন্য বিশেষ মেন্টরশিপ।" },
    { icon: <Award size={32} />, title: "আপডেটেড কোর্স মডিউল", desc: "আধুনিক প্রযুক্তির সাথে তাল মিলিয়ে কারিকুলাম।" },
    { icon: <HeartPulse size={32} />, title: "ক্যারিয়ার সাপোর্ট", desc: "কোর্স শেষেও জব এবং ফ্রিল্যান্সিং এর জন্য সাপোর্ট।" },
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">কেন এনডিআই বেছে নেবেন?</h2>
          <div className="h-1.5 w-24 bg-[#0056D2] mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center text-[#0056D2] dark:text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 dark:text-white leading-tight">{f.title}</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LearningProcess: React.FC = () => {
  const steps = [
    { title: "স্কিল শিখুন", desc: "আধুনিক প্রযুক্তিতে নিজেকে দক্ষ করুন", icon: <Laptop /> },
    { title: "প্রজেক্ট করুন", desc: "বাস্তব অভিজ্ঞতার জন্য প্রজেক্ট তৈরি", icon: <Target /> },
    { title: "ফ্রিল্যান্সিং শুরু করুন", desc: "মার্কেটপ্লেসে আপনার ক্যারিয়ার শুরু", icon: <Briefcase /> },
    { title: "ক্যারিয়ার গড়ুন", desc: "সফলতার সাথে এগিয়ে চলুন", icon: <Award /> },
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">আপনার শেখার যাত্রা</h2>
          <p className="text-gray-500 dark:text-slate-400 font-bold max-w-2xl mx-auto">আমরা আপনাকে প্রতিটি ধাপে সাহায্য করব যাতে আপনি একজন দক্ষ পেশাদার হিসেবে গড়ে উঠতে পারেন।</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-[#0056D2] dark:text-blue-400 mb-6">
                {React.cloneElement(s.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-black mb-3 dark:text-white">{s.title}</h3>
              <p className="text-gray-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Motivation: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  if (!settings.showMotivationSection) return null;
  return (
    <section className="py-24 bg-[#002553] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-5xl font-black leading-tight">
            আজ আপনি যা শিখবেন, <br /> <span className="text-blue-400">আগামীকাল সেটাই হবে আপনার ক্যারিয়ার।</span>
          </h2>
          <p className="text-xl text-blue-100 font-medium opacity-90 leading-relaxed">
            "{settings.motivationText}"
          </p>
          <button className="bg-white text-[#002553] px-10 py-4 rounded font-black text-lg hover:bg-blue-50 transition-all">
            আজই শুরু করুন
          </button>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-md border border-white/10">
            <h3 className="text-4xl font-black mb-2">৮০+</h3>
            <p className="text-sm font-bold opacity-70">ঘন্টার ভিডিও কোর্স</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-md border border-white/10">
            <h3 className="text-4xl font-black mb-2">২৪/৭</h3>
            <p className="text-sm font-bold opacity-70">মেন্টরশিপ সাপোর্ট</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-md border border-white/10">
            <h3 className="text-4xl font-black mb-2">১০০%</h3>
            <p className="text-sm font-bold opacity-70">বাস্তব প্রজেক্ট</p>
          </div>
          <div className="bg-white/10 p-6 rounded-lg backdrop-blur-md border border-white/10">
            <h3 className="text-4xl font-black mb-2">লাইফটাইম</h3>
            <p className="text-sm font-bold opacity-70">কোর্স এক্সেস</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const JobOpportunity: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  if (!settings.showJobSection) return null;
  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800" 
              alt="Career" 
              className="rounded-2xl shadow-xl border border-gray-100 dark:border-slate-800"
            />
          </div>
          <div className="lg:w-1/2 space-y-8">
            <h4 className="text-[#0056D2] font-black uppercase tracking-widest text-sm">ক্যারিয়ার ফোকাস</h4>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white leading-tight">
              বিশ্বমানের স্কিল শিখুন, <br /> <span className="text-[#0056D2]">পেশাদার ক্যারিয়ার গড়ুন</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
              {settings.jobOpportunityText}
            </p>
            <div className="space-y-4">
              {["ইন্ডাস্ট্রি লেভেল মেন্টরশিপ", "বাস্তব কাজের অভিজ্ঞতা", "ক্যারিয়ার প্লেসমেন্ট সহায়তা"].map((t, i) => (
                <div key={i} className="flex items-center font-bold text-gray-700 dark:text-slate-300">
                  <CheckCircle2 className="text-green-500 mr-3" size={20} />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const AgencyInfo: React.FC<{ settings: SiteSettings; onViewChange: any }> = ({ settings, onViewChange }) => {
  if (!settings.showAgencySection) return null;
  return (
    <section className="py-24 bg-gray-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-10">
            <div className="space-y-4">
              <h4 className="text-[#0056D2] font-black uppercase tracking-[0.3em] text-sm">NDI Professional Wing</h4>
              <h2 className="text-4xl font-black text-gray-900 dark:text-white">WebTurex Agency</h2>
            </div>
            <p className="text-xl text-gray-600 dark:text-slate-400 leading-relaxed font-medium">
              {settings.agencyText}
            </p>
            <button 
              onClick={() => onViewChange('AGENCY')}
              className="flex items-center px-10 py-4 bg-[#0056D2] text-white rounded font-black text-lg shadow-lg hover:bg-[#00419e] transition-all"
            >
              এজেন্সি সম্পর্কে জানুন <ArrowRight size={20} className="ml-3" />
            </button>
          </div>
          <div className="lg:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
              alt="Agency" 
              className="rounded-2xl shadow-2xl dark:opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export const WhatsAppCTA: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const handleWA = () => {
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('হ্যালো, আমি আপনার ইনস্টিটিউট সম্পর্কে জানতে চাই।')}`, '_blank');
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EBF3FF] dark:bg-slate-800 p-12 md:p-24 rounded-3xl text-center shadow-sm">
          <h2 className="text-3xl md:text-5xl font-black text-[#002553] dark:text-white mb-8">ক্যারিয়ার শুরু করতে সাহায্য চান?</h2>
          <p className="text-xl text-gray-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto font-medium">আমাদের মেন্টরদের সাথে সরাসরি কথা বলুন এবং আপনার জন্য সঠিক কোর্সটি বেছে নিন।</p>
          <button 
            onClick={handleWA}
            className="inline-flex items-center px-12 py-5 bg-[#0056D2] text-white rounded font-black text-xl shadow-lg hover:bg-[#00419e] transition-all"
          >
            <MessageCircle size={28} className="mr-4" />
            ফ্রি কনসালটেশন নিন
          </button>
        </div>
      </div>
    </section>
  );
};
