import React from 'react';
import { Facebook, HeartHandshake } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <div className="w-full mt-12 bg-slate-900/80 backdrop-blur-lg border-t border-emerald-900/50">
      <div className="max-w-4xl mx-auto px-6 py-10 text-center">
        
        <div className="flex justify-center mb-4">
          <div className="bg-emerald-600/20 p-3 rounded-full">
             <HeartHandshake className="w-8 h-8 text-emerald-400" />
          </div>
        </div>

        <h3 className="text-lg md:text-xl font-bold text-emerald-200 mb-2">
          সৌজন্যে: "স্টেশন পাড়া দাওয়াহ্ কমিউনিটি"
        </h3>
        
        <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 max-w-2xl mx-auto">
          "স্টেশন পাড়া দাওয়াহ্ কমিউনিটি" একটি সামাজিক সেবা মূলক প্লাটফর্ম। মুসলিমদের মাঝে ভ্রাতৃত্ব ও দ্বীনি সচেতনতা বৃদ্ধি করার পাশাপাশি নববী আদর্শে ঐক্যবদ্ধ করা এর অন্যতম লক্ষ্য ও উদ্দেশ্য।
        </p>

        <a 
          href="https://www.facebook.com/share/1AGnmXSpZS/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1877F2] hover:bg-[#1464CC] text-white rounded-full transition-colors duration-300 shadow-lg hover:shadow-blue-500/30"
        >
          <Facebook size={20} fill="white" />
          <span className="font-semibold">ফেসবুকে আমাদের ফলো করুন</span>
        </a>
      </div>
    </div>
  );
};

export default Footer;