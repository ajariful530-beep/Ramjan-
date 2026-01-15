import React from 'react';
import { toBengaliNumber } from '../utils/dateUtils';

interface CountdownCardProps {
  value: number;
  label: string;
}

const CountdownCard: React.FC<CountdownCardProps> = ({ value, label }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white/10 backdrop-blur-md border border-emerald-500/30 rounded-2xl shadow-xl transform transition hover:scale-105 duration-300">
      <span className="text-4xl md:text-6xl font-bold text-emerald-300 drop-shadow-lg">
        {toBengaliNumber(value)}
      </span>
      <span className="text-sm md:text-lg text-emerald-100 mt-2 font-medium">
        {label}
      </span>
    </div>
  );
};

export default CountdownCard;