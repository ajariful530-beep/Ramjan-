import React, { useState, useEffect } from 'react';
import { Moon, Star } from 'lucide-react';
import { calculateTimeDifference, toBengaliNumber } from './utils/dateUtils';
import CountdownCard from './components/CountdownCard';
import Footer from './components/Footer';
import { DateDiff } from './types';

// Target: Evening (6 PM approx) of Tue, Feb 17, 2026
// Note: Month is 0-indexed in JS Date (0 = Jan, 1 = Feb)
const TARGET_DATE = new Date(2026, 1, 17, 18, 0, 0); 

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<DateDiff>({
    totalMonths: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeDifference(TARGET_DATE));
      setIsLoading(false);
    }, 1000);

    // Initial call to avoid 1s delay
    setTimeLeft(calculateTimeDifference(TARGET_DATE));
    setIsLoading(false);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-emerald-950 to-black text-white overflow-x-hidden">
      
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-10 right-10 text-emerald-500/10 animate-pulse">
           <Moon size={120} />
        </div>
        <div className="absolute top-1/4 left-10 text-yellow-500/10">
           <Star size={40} />
        </div>
        <div className="absolute bottom-1/3 right-1/4 text-white/5">
           <Star size={20} />
        </div>
      </div>

      <main className="flex-grow z-10 flex flex-col items-center justify-center px-4 pt-16 pb-8">
        
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-900/30 px-4 py-1.5 rounded-full border border-emerald-500/20 mb-4">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="text-emerald-200 text-sm font-medium">লাইভ কাউন্টডাউন</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-white to-emerald-200 drop-shadow-sm leading-tight">
            ২০২৬ সালের পবিত্র রমজান মাস
          </h1>
          
          <div className="text-slate-300 text-lg md:text-xl font-light">
             Evening of Tue, Feb 17, 2026 – Wed, Mar 18, 2026
          </div>
        </div>

        {/* Dynamic Text Sentence */}
        <div className="text-center mb-10 max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed text-emerald-50 font-medium">
             ২০২৬ সালের পবিত্র রমজান মাস আর মাত্র 
             <span className="text-yellow-400 font-bold mx-1"> {toBengaliNumber(timeLeft.totalMonths)} </span> মাস
             <span className="text-yellow-400 font-bold mx-1"> {toBengaliNumber(timeLeft.days)} </span> দিন
             <span className="text-yellow-400 font-bold mx-1"> {toBengaliNumber(timeLeft.hours)} </span> ঘণ্টা
             <span className="text-yellow-400 font-bold mx-1"> {toBengaliNumber(timeLeft.minutes)} </span> মিনিট
             <span className="text-yellow-400 font-bold mx-1"> {toBengaliNumber(timeLeft.seconds)} </span> সেকেন্ড বাকি
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-5xl">
          {isLoading ? (
             <div className="col-span-full text-center text-emerald-400 animate-pulse">লোড হচ্ছে...</div>
          ) : (
            <>
              <CountdownCard value={timeLeft.totalMonths} label="মাস" />
              <CountdownCard value={timeLeft.days} label="দিন" />
              <CountdownCard value={timeLeft.hours} label="ঘণ্টা" />
              <CountdownCard value={timeLeft.minutes} label="মিনিট" />
              <CountdownCard value={timeLeft.seconds} label="সেকেন্ড" />
            </>
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default App;