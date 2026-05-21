import React, { useState, useEffect } from 'react';
import { Search, Users, MapPin, Link as LinkIcon, Book, Star } from 'lucide-react';
import { Card, CardHeader } from '../components/UI/Card';
import { Skeleton } from '../components/UI/Skeleton';
import { Button } from '../components/UI/Button';
import { githubApi } from '../services/githubApi';
import { useDebounce } from '../hooks/useDebounce';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

export function GitHubAnalytics() {
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      fetchUserData(debouncedSearchTerm);
    } else {
      setUser(null);
      setRepos([]);
      setError(null);
    }
  }, [debouncedSearchTerm]);

  const fetchUserData = async (username) => {
    setLoading(true);
    setError(null);
    try {
      const userData = await githubApi.getUser(username);
      const repoData = await githubApi.getRepos(username);
      setUser(userData);
      setRepos(repoData);
    } catch (err) {
      setError(err.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const langData = githubApi.processLanguages(repos);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">GitHub Analytics</h1>
          <p className="text-[var(--muted)] mt-1">Search and analyze developer profiles.</p>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
          <input 
            type="text" 
            placeholder="Enter GitHub username..." 
            value={searchTerm}
            onChange={handleSearchChange}
            className="pl-10 pr-4 py-2 w-full bg-[var(--card)] border border-[var(--border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </header>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg">
          {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1 space-y-4">
            <Skeleton className="w-24 h-24 rounded-full mx-auto" />
            <Skeleton className="h-6 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-1/2 mx-auto" />
          </Card>
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-32 rounded-xl" />
          </div>
        </div>
      )}

      {!loading && user && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Profile Card */}
          <Card className="lg:col-span-1 text-center flex flex-col items-center">
            <img 
              src={user.avatar_url} 
              alt={user.name} 
              className="w-32 h-32 rounded-full border-4 border-[var(--border)] shadow-lg mb-4"
            />
            <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline mb-2">@{user.login}</a>
            <p className="text-[var(--muted)] text-sm mb-4">{user.bio}</p>
            
            <div className="w-full grid grid-cols-2 gap-4 py-4 border-t border-[var(--border)]">
              <div>
                <p className="text-2xl font-bold">{user.followers}</p>
                <p className="text-xs text-[var(--muted)] uppercase tracking-wider">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{user.following}</p>
                <p className="text-xs text-[var(--muted)] uppercase tracking-wider">Following</p>
              </div>
            </div>

            <div className="w-full flex flex-col gap-2 text-sm text-[var(--muted)] items-start pt-4 border-t border-[var(--border)]">
              {user.location && (
                <div className="flex items-center gap-2"><MapPin size={16} /> {user.location}</div>
              )}
              {user.company && (
                <div className="flex items-center gap-2"><Users size={16} /> {user.company}</div>
              )}
              {user.blog && (
                <div className="flex items-center gap-2"><LinkIcon size={16} /> <a href={user.blog} className="hover:text-blue-500 truncate" target="_blank" rel="noopener noreferrer">{user.blog}</a></div>
              )}
            </div>
          </Card>

          {/* Analytics Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader title="Public Repositories" />
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-500/10 text-blue-500 rounded-lg">
                    <Book size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold">{user.public_repos}</h3>
                  </div>
                </div>
              </Card>
              
              <Card>
                <CardHeader title="Public Gists" />
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-lg">
                    <Star size={32} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold">{user.public_gists}</h3>
                  </div>
                </div>
              </Card>
            </div>

            {/* Language Chart */}
            {langData.length > 0 && (
              <Card>
                <CardHeader title="Top Languages (Recent Repos)" />
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={langData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {langData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text)' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  {langData.map((lang, idx) => (
                    <div key={lang.name} className="flex items-center gap-2 text-sm">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                      {lang.name}
                    </div>
                  ))}
                </div>
              </Card>
            )}
            
            {/* Recent Repos */}
            <Card>
              <CardHeader title="Recent Repositories" action={<Button variant="outline" className="text-xs py-1 px-2">View All</Button>} />
              <div className="space-y-4">
                {repos.slice(0, 3).map(repo => (
                  <div key={repo.id} className="p-4 border border-[var(--border)] rounded-lg hover:border-blue-500 transition-colors">
                    <div className="flex justify-between items-start">
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="font-semibold text-lg hover:text-blue-500">{repo.name}</a>
                      <div className="flex items-center gap-1 text-sm text-[var(--muted)]">
                        <Star size={14} /> {repo.stargazers_count}
                      </div>
                    </div>
                    {repo.description && <p className="text-sm text-[var(--muted)] mt-2 line-clamp-1">{repo.description}</p>}
                    <div className="flex items-center gap-4 mt-3 text-xs text-[var(--muted)]">
                      {repo.language && (
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span> {repo.language}
                        </div>
                      )}
                      <div>Updated: {new Date(repo.updated_at).toLocaleDateString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
