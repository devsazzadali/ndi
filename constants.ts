
import { Course, SiteSettings } from './types';

export const APP_NAME = "Next Digital Institute (NDI)";

export const DEFAULT_SETTINGS: SiteSettings = {
  whatsappNumber: "8801700000000",
  facebookUrl: "https://www.facebook.com/NextDigitalInstitute",
  motivationTitle: "আপনার স্বপ্ন পূরণের পথে আমরা আছি আপনার সাথে",
  motivationText: "সঠিক গাইডলাইন পেলে যে কেউ সফল হতে পারে। এনডিআই আপনাকে দিচ্ছে সেই প্রফেশনাল গাইডলাইন যা আপনার ক্যারিয়ার বদলে দেবে।",
  jobOpportunityText: "আমরা শুধু কোর্স বিক্রি করি না — আমরা ক্যারিয়ার নিয়ে কাজ করি। এনডিআই-তে আপনি পাবেন ফ্রিল্যান্সিং mindset, রিমোট জব ধারণা এবং স্কিল দিয়ে আয় করার বাস্তব দিকনির্দেশনা।",
  agencyText: "WebTurex Agency হলো Next Digital Institute-এর প্রফেশনাল উইং। এখানে বাস্তব ক্লায়েন্ট প্রজেক্ট, প্রফেশনাল কাজের পরিবেশ এবং ইন্ডাস্ট্রি-লেভেল অভিজ্ঞতা তুলে ধরা হয়।",
  showJobSection: true,
  showAgencySection: true,
  showMotivationSection: true
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'ndi-1',
    title: 'WordPress Theme Customization with Freelancing',
    description: 'WordPress শিখে কীভাবে ক্লায়েন্টের কাজ করবেন, থিম কাস্টমাইজ করবেন, এবং ফ্রিল্যান্সিং মার্কেটপ্লেসে আয় করবেন — সবকিছু হাতে-কলমে শেখানো হয়।',
    shortDescription: 'কোডিং ছাড়া প্রফেশনাল ওয়েবসাইট তৈরি এবং ফ্রিল্যান্সিং শিখুন। থিম কাস্টমাইজেশন ও মার্কেটপ্লেস গাইডলাইন।',
    thumbnail: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    level: 'Beginner',
    price: 3500,
    isVisible: true,
    instructor: 'নাহিদ হাসান',
    modules: [
      { id: 'm1', title: 'ওয়ার্ডপ্রেস বেসিক ও ডোমেইন হোস্টিং', lessons: 5, description: 'ওয়ার্ডপ্রেস সেটআপ এবং ডোমেইন হোস্টিং সম্পর্কে বিস্তারিত।', isLocked: false },
      { id: 'm2', title: 'এলিমেন্টর পেজ বিল্ডার মাস্টারি', lessons: 10, description: 'এলিমেন্টর দিয়ে যে কোনো ডিজাইন করা শিখুন।', isLocked: true },
      { id: 'm3', title: 'ফ্রিল্যান্সিং মার্কেটপ্লেস গাইড', lessons: 8, description: 'ফাইবার ও আপওয়ার্কে অ্যাকাউন্ট খোলা ও অর্ডার পাওয়ার কৌশল।', isLocked: true }
    ]
  },
  {
    id: 'ndi-2',
    title: 'Frontend Website Development with Freelancing',
    description: 'HTML, CSS, JavaScript থেকে শুরু করে modern frontend skill — বাস্তব ওয়েবসাইট বানানো ও ফ্রিল্যান্সিং ক্যারিয়ার গড়ার পূর্ণ গাইডলাইন।',
    shortDescription: 'রিয়েক্ট জেএস এবং জাভাস্ক্রিপ্ট দিয়ে আধুনিক ওয়েব অ্যাপ তৈরি। প্রজেক্ট ভিত্তিক শেখা ও ক্যারিয়ার গাইড।',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    level: 'Intermediate',
    price: 6000,
    isVisible: true,
    instructor: 'আরিফ হোসেন',
    modules: [
      { id: 'm4', title: 'HTML5 ও CSS3 ফাউন্ডেশন', lessons: 12, description: 'রেসপন্সিভ ডিজাইন এবং আধুনিক লেআউট।', isLocked: false },
      { id: 'm5', title: 'জাভাস্ক্রিপ্ট লজিক মাস্টারি', lessons: 15, description: 'প্রোগ্রামিং ফান্ডামেন্টাল এবং DOM ম্যানিপুলেশন।', isLocked: true }
    ]
  },
  {
    id: 'ndi-3',
    title: 'Business Development Bootcamp',
    description: 'শুধু স্কিল নয়, কীভাবে ক্লায়েন্ট খুঁজবেন, কীভাবে নিজের সার্ভিস বিক্রি করবেন, এবং ব্যবসার মতো করে কাজ করবেন — এই কোর্স আপনাকে সেই mindset দেবে।',
    shortDescription: 'আপনার ব্যবসায়িক দক্ষতা বাড়িয়ে ক্যারিয়ারে সফল হোন। ক্লায়েন্ট কমিউনিকেশন ও সেলস টেকনিক।',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    level: 'Advanced',
    price: 4500,
    isVisible: true,
    instructor: 'নাহিদ হাসান',
    modules: [
      { id: 'm6', title: 'বিজনেসের মূল ভিত্তি', lessons: 6, description: 'বিজনেস প্ল্যানিং এবং মার্কেট অ্যানালাইসিস।', isLocked: false }
    ]
  }
];
