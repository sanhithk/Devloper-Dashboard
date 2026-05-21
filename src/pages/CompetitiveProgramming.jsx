import React, { useState, useEffect } from 'react';
import { Search, Trophy, Code, Target, Zap, Activity } from 'lucide-react';
import { Card, CardHeader } from '../components/UI/Card';
import { Skeleton } from '../components/UI/Skeleton';
import { leetcodeApi } from '../services/leetcodeApi';
import { codeforcesApi } from '../services/codeforcesApi';
import { useDebounce } from '../hooks/useDebounce';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export function CompetitiveProgramming() {
  const [lcSearch, setLcSearch] = useState('');
  const [cfSearch, setCfSearch] = useState('');
  
  const [lcData, setLcData] = useState(null);
  const [cfData, setCfData] = useState(null);
  
  const [lcLoading, setLcLoading] = useState(false);
  const [cfLoading, setCfLoading] = useState(false);
  
  const [lcError, setLcError] = useState(null);
  const [cfError, setCfError] = useState(null);

  const debouncedLc = useDebounce(lcSearch, 800);
  const debouncedCf = useDebounce(cfSearch, 800);

  useEffect(() => {
    if (debouncedLc) fetchLc(debouncedLc);
    else { setLcData(null); setLcError(null); }
  }, [debouncedLc]);

  useEffect(() => {
    if (debouncedCf) fetchCf(debouncedCf);
    else { setCfData(null); setCfError(null); }
  }, [debouncedCf]);

  const fetchLc = async (username) => {
    setLcLoading(true);
    setLcError(null);
    try {
      const data = await leetcodeApi.getStats(username);
      setLcData(data);
    } catch (err) {
      setLcError(err.message);
      setLcData(null);
    } finally {
      setLcLoading(false);
    }
  };

  const fetchCf = async (handle) => {
    setCfLoading(true);
    setCfError(null);
    try {
      const data = await codeforcesApi.getUser(handle);
      setCfData(data);
    } catch (err) {
      setCfError(err.message);
      setCfData(null);
    } finally {
      setCfLoading(false);
    }
  };

  const getCfColor = (rating) => {
    if (!rating) return 'text-gray-500';
    if (rating < 1200) return 'text-gray-500'; // Newbie
    if (rating < 1400) return 'text-green-500'; // Pupil
    if (rating < 1600) return 'text-teal-500'; // Specialist
    if (rating < 1900) return 'text-blue-500'; // Expert
    if (rating < 2100) return 'text-purple-500'; // Candidate Master
    if (rating < 2300) return 'text-yellow-500'; // Master
    if (rating < 2400) return 'text-yellow-400'; // International Master
    if (rating < 2600) return 'text-red-400'; // Grandmaster
    if (rating < 3000) return 'text-red-500'; // International Grandmaster
    return 'text-red-600'; // Legendary Grandmaster
  };

  const lcChartData = lcData ? [
    { name: 'Easy', value: lcData.easySolved, color: '#10b981' }, // Emerald
    { name: 'Medium', value: lcData.mediumSolved, color: '#f59e0b' }, // Amber
    { name: 'Hard', value: lcData.hardSolved, color: '#ef4444' } // Red
  ].filter(d => d.value > 0) : [];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Trophy className="text-yellow-500" /> Competitive Programming
        </h1>
        <p className="text-[var(--muted)] mt-1">Track your progress across LeetCode and Codeforces.</p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* LeetCode Section */}
        <div className="space-y-4">
          <Card className="border-t-4 border-t-yellow-500">
            <CardHeader title="LeetCode Profile" />
            <div className="relative w-full mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
              <input 
                type="text" 
                placeholder="Enter LeetCode username..." 
                value={lcSearch}
                onChange={(e) => setLcSearch(e.target.value)}
                className="pl-10 pr-4 py-2 w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
              />
            </div>

            {lcError && <div className="text-red-500 text-sm p-3 bg-red-500/10 rounded-lg">{lcError}</div>}
            
            {lcLoading && (
              <div className="space-y-4 mt-4">
                <Skeleton className="h-24 w-full rounded-xl" />
                <Skeleton className="h-48 w-full rounded-xl" />
              </div>
            )}

            {!lcLoading && lcData && (
              <div className="mt-6 space-y-6 animate-in fade-in">
                <div className="flex items-center gap-4 p-4 bg-[var(--bg)] rounded-xl border border-[var(--border)]">
                  <div className="p-4 bg-yellow-500/10 text-yellow-500 rounded-full">
                    <Code size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{lcData.totalSolved} <span className="text-sm font-normal text-[var(--muted)]">/ {lcData.totalQuestions}</span></h3>
                    <p className="text-sm text-[var(--muted)]">Total Problems Solved</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-xl font-bold">{lcData.acceptanceRate}%</p>
                    <p className="text-sm text-[var(--muted)]">Acceptance</p>
                  </div>
                </div>

                {lcChartData.length > 0 && (
                  <div className="flex flex-col md:flex-row items-center gap-6 p-4 bg-[var(--bg)] rounded-xl border border-[var(--border)]">
                    <div className="h-48 w-full md:w-1/2">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={lcChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={70}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {lcChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="w-full md:w-1/2 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Easy</span>
                        <span className="font-bold">{lcData.easySolved} <span className="text-xs font-normal text-[var(--muted)]">/ {lcData.totalEasy}</span></span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-500"></span> Medium</span>
                        <span className="font-bold">{lcData.mediumSolved} <span className="text-xs font-normal text-[var(--muted)]">/ {lcData.totalMedium}</span></span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500"></span> Hard</span>
                        <span className="font-bold">{lcData.hardSolved} <span className="text-xs font-normal text-[var(--muted)]">/ {lcData.totalHard}</span></span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>

        {/* Codeforces Section */}
        <div className="space-y-4">
          <Card className="border-t-4 border-t-blue-500 h-full">
            <CardHeader title="Codeforces Profile" />
            <div className="relative w-full mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
              <input 
                type="text" 
                placeholder="Enter Codeforces handle..." 
                value={cfSearch}
                onChange={(e) => setCfSearch(e.target.value)}
                className="pl-10 pr-4 py-2 w-full bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            {cfError && <div className="text-red-500 text-sm p-3 bg-red-500/10 rounded-lg">{cfError}</div>}
            
            {cfLoading && (
              <div className="space-y-4 mt-4">
                <Skeleton className="h-32 w-full rounded-xl" />
                <div className="grid grid-cols-2 gap-4">
                  <Skeleton className="h-24 rounded-xl" />
                  <Skeleton className="h-24 rounded-xl" />
                </div>
              </div>
            )}

            {!cfLoading && cfData && (
              <div className="mt-6 space-y-6 animate-in fade-in">
                <div className="flex items-center gap-6 p-6 bg-[var(--bg)] rounded-xl border border-[var(--border)]">
                  {cfData.avatar && (
                    <img src={cfData.avatar} alt={cfData.handle} className="w-20 h-20 rounded-lg border-2 border-[var(--border)]" />
                  )}
                  <div>
                    <h3 className={`text-2xl font-bold ${getCfColor(cfData.rating)}`}>{cfData.handle}</h3>
                    <p className="capitalize font-medium text-[var(--muted)]">{cfData.rank || 'Unrated'}</p>
                    {cfData.organization && <p className="text-sm mt-1 flex items-center gap-1"><Target size={14}/> {cfData.organization}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[var(--bg)] rounded-xl border border-[var(--border)] text-center">
                    <Activity className="mx-auto mb-2 text-blue-500" size={24} />
                    <p className="text-sm text-[var(--muted)]">Current Rating</p>
                    <p className={`text-2xl font-bold ${getCfColor(cfData.rating)}`}>{cfData.rating || 0}</p>
                  </div>
                  <div className="p-4 bg-[var(--bg)] rounded-xl border border-[var(--border)] text-center">
                    <Zap className="mx-auto mb-2 text-yellow-500" size={24} />
                    <p className="text-sm text-[var(--muted)]">Max Rating</p>
                    <p className={`text-2xl font-bold ${getCfColor(cfData.maxRating)}`}>{cfData.maxRating || 0}</p>
                    <p className="text-xs text-[var(--muted)] capitalize">({cfData.maxRank || 'Unrated'})</p>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

      </div>
    </div>
  );
}
