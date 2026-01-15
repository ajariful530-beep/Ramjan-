import { DateDiff } from '../types';

/**
 * Converts English digits to Bengali digits.
 */
export const toBengaliNumber = (num: number): string => {
  const englishToBengaliMap: { [key: string]: string } = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };

  return num.toString().replace(/\d/g, (match) => englishToBengaliMap[match]);
};

/**
 * Calculates the precise difference between now and a target date
 * broken down into months, days, hours, minutes, seconds.
 */
export const calculateTimeDifference = (targetDate: Date): DateDiff => {
  const now = new Date();
  
  // If target is in the past
  if (now >= targetDate) {
    return { totalMonths: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let tempDate = new Date(now);
  
  // Calculate Months
  let months = (targetDate.getFullYear() - now.getFullYear()) * 12;
  months -= now.getMonth();
  months += targetDate.getMonth();

  // Adjust if day of month is smaller in target than start
  const targetDay = targetDate.getDate();
  const currentDay = now.getDate();
  
  if (targetDay < currentDay) {
    months--;
  }

  // Add months to tempDate to calculate days remainder
  tempDate.setMonth(tempDate.getMonth() + months);

  // Calculate Days
  let diffTime = Math.abs(targetDate.getTime() - tempDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); 
  
  // Update tempDate with days
  // We use the remainder milliseconds for H/M/S
  // Recalculate precise H/M/S based on the pure millisecond difference remaining
  // after accounting for full months and full days.
  
  // Re-calculate temp date to be accurate up to the day
  tempDate = new Date(now);
  tempDate.setMonth(tempDate.getMonth() + months);
  tempDate.setDate(tempDate.getDate() + diffDays);
  
  let remainingMillis = targetDate.getTime() - tempDate.getTime();
  
  // Handle slight negative offset due to daylight savings or month length quirks
  if (remainingMillis < 0) {
      remainingMillis = 0;
  }

  const hours = Math.floor((remainingMillis / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((remainingMillis / (1000 * 60)) % 60);
  const seconds = Math.floor((remainingMillis / 1000) % 60);

  return {
    totalMonths: Math.max(0, months),
    days: diffDays,
    hours,
    minutes,
    seconds
  };
};