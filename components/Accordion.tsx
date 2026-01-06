
import React, { useState } from 'react';
import { Module } from '../types';
import { ChevronDown, Lock, PlayCircle, Clock } from 'lucide-react';

interface AccordionProps {
  modules: Module[];
}

const Accordion: React.FC<AccordionProps> = ({ modules }) => {
  const [openId, setOpenId] = useState<string | null>(modules[0]?.id || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      {modules.map((module, index) => (
        <div 
          key={module.id} 
          className={`border rounded-xl overflow-hidden transition-all duration-300 ${
            openId === module.id 
              ? 'border-indigo-300 dark:border-blue-900 shadow-lg shadow-indigo-50 dark:shadow-none' 
              : 'border-gray-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-blue-900'
          }`}
        >
          <button
            onClick={() => toggle(module.id)}
            className="w-full px-6 py-4 flex items-center justify-between bg-white dark:bg-slate-800 text-left transition-colors"
          >
            <div className="flex items-center space-x-4">
              <span className="bg-gray-100 dark:bg-slate-700 text-gray-500 dark:text-slate-400 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                {index + 1}
              </span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{module.title}</h4>
                <div className="flex items-center text-xs text-gray-500 dark:text-slate-400 mt-1">
                  <PlayCircle size={12} className="mr-1" />
                  <span>{module.lessons} টি ভিডিও লেসন</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              {module.isLocked && (
                <Lock size={16} className="text-gray-400 dark:text-slate-500 mr-4" />
              )}
              <ChevronDown 
                size={20} 
                className={`text-gray-400 dark:text-slate-500 transition-transform duration-300 ${openId === module.id ? 'rotate-180' : ''}`} 
              />
            </div>
          </button>
          
          <div 
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              openId === module.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-6 pb-6 pt-2 bg-white dark:bg-slate-800 relative transition-colors">
              <p className="text-gray-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                {module.description}
              </p>
              
              {module.isLocked && (
                <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                  <div className="bg-white/90 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 p-4 rounded-xl shadow-xl flex flex-col items-center">
                    <Lock size={24} className="text-[#0F62A1] dark:text-blue-400 mb-2" />
                    <span className="text-gray-900 dark:text-white font-bold mb-1">কনটেন্টটি লক করা</span>
                    <p className="text-xs text-gray-500 dark:text-slate-400">এনরোল করলে এক্সেস পাবেন</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
