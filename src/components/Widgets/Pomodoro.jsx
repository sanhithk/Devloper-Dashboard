import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Code2 } from 'lucide-react';
import { Button } from '../UI/Button';

export function Pomodoro() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Optional: Add notification here
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === 'work' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'work' 
    ? ((25 * 60 - timeLeft) / (25 * 60)) * 100 
    : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

  return (
    <div className="flex flex-col items-center p-6 bg-[var(--card)] rounded-xl border border-[var(--border)] relative overflow-hidden">
      {/* Progress Background */}
      <div 
        className={`absolute bottom-0 left-0 w-full opacity-10 transition-all duration-1000 ease-linear ${mode === 'work' ? 'bg-red-500' : 'bg-green-500'}`}
        style={{ height: `${progress}%` }}
      />
      
      <div className="flex gap-2 mb-8 relative z-10 bg-[var(--bg)] p-1 rounded-lg">
        <button
          onClick={() => switchMode('work')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'work' ? 'bg-red-500 text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
          }`}
        >
          <Code2 size={16} /> Focus
        </button>
        <button
          onClick={() => switchMode('break')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            mode === 'break' ? 'bg-green-500 text-white' : 'text-[var(--muted)] hover:text-[var(--text)]'
          }`}
        >
          <Coffee size={16} /> Break
        </button>
      </div>

      <div className="text-7xl font-bold font-mono tracking-wider mb-8 relative z-10 text-[var(--text)]">
        {formatTime(timeLeft)}
      </div>

      <div className="flex items-center gap-4 relative z-10">
        <Button 
          onClick={toggleTimer} 
          variant={mode === 'work' ? (isRunning ? 'outline' : 'primary') : (isRunning ? 'outline' : 'secondary')}
          className={`w-32 gap-2 ${mode === 'work' && !isRunning ? 'bg-red-500 hover:bg-red-600 focus:ring-red-500 shadow-red-500/20' : ''} ${mode === 'break' && !isRunning ? 'bg-green-500 hover:bg-green-600 text-white border-transparent' : ''}`}
        >
          {isRunning ? <><Pause size={18} /> Pause</> : <><Play size={18} /> Start</>}
        </Button>
        <Button onClick={resetTimer} variant="ghost" className="p-2 h-auto" title="Reset">
          <RotateCcw size={20} />
        </Button>
      </div>
    </div>
  );
}
