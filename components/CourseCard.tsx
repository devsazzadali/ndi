
import React from 'react';
import { Course } from '../types';
import { Star, ChevronRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onClick: (c: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  return (
    <div 
      className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 dark:border-slate-700 flex flex-col"
      onClick={() => onClick(course)}
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-slate-900">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Course Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 dark:bg-slate-800/90 text-[#0056D2] dark:text-blue-400 px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider shadow-sm border border-gray-100 dark:border-slate-700">
            {course.level === 'Beginner' ? 'প্রফেশনাল সার্টিফিকেট' : 'স্পেশালাইজেশন'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        {/* Provider Label */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-5 h-5 bg-[#0056D2] rounded-sm flex items-center justify-center text-[10px] text-white font-bold">N</div>
          <span className="text-[11px] font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wide">Next Digital Institute</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#0056D2] dark:group-hover:text-blue-400 transition-colors leading-snug min-h-[3rem] line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-gray-500 dark:text-slate-400 text-xs font-medium line-clamp-2 mb-4">
          {course.shortDescription}
        </p>
        
        <div className="mt-auto space-y-3">
          {/* Rating */}
          <div className="flex items-center text-xs">
            <span className="font-black text-gray-900 dark:text-white mr-1.5">৪.৯</span>
            <div className="flex text-amber-500 mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} fill="currentColor" />
              ))}
            </div>
            <span className="text-gray-400">(২.৫k ভিউ)</span>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-700">
             <span className="text-sm font-black text-[#0056D2] dark:text-blue-400">৳{course.price.toLocaleString('bn-BD')}</span>
             <button className="text-[10px] font-black text-gray-400 group-hover:text-[#0056D2] uppercase tracking-widest flex items-center transition-colors">
               বিস্তারিত <ChevronRight size={12} className="ml-0.5" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
