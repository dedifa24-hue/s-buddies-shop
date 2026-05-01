import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface DropTimerProps {
  targetDate: Date;
  statusText?: string;
}

export default function DropTimer({ targetDate, statusText = "진행 중" }: DropTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +targetDate - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <span className="sb-badge bg-red-50 text-red-600 tracking-widest">{statusText}</span>
      </div>
      
      <div className="flex items-center gap-2 text-xl font-bold tracking-widest text-sb-secondary font-mono">
        <Clock size={20} className="text-gray-400 mr-1" />
        <div className="flex gap-1">
          <span className="bg-gray-50 px-2 py-1 rounded-lg">{formatNumber(timeLeft.days)}<span className="text-xs text-gray-400 ml-1 uppercase">d</span></span>
          <span className="py-1">:</span>
          <span className="bg-gray-50 px-2 py-1 rounded-lg">{formatNumber(timeLeft.hours)}<span className="text-xs text-gray-400 ml-1 uppercase">h</span></span>
          <span className="py-1">:</span>
          <span className="bg-gray-50 px-2 py-1 rounded-lg">{formatNumber(timeLeft.minutes)}<span className="text-xs text-gray-400 ml-1 uppercase">m</span></span>
          <span className="py-1">:</span>
          <span className="bg-gray-50 px-2 py-1 rounded-lg text-sb-main">{formatNumber(timeLeft.seconds)}<span className="text-xs text-gray-400 ml-1 uppercase">s</span></span>
        </div>
      </div>
    </div>
  );
}
