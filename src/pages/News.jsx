import React, { useState, useEffect } from 'react';
import { ExternalLink, Clock, Newspaper } from 'lucide-react';
import { newsApi } from '../services/newsApi';
import { Skeleton } from '../components/UI/Skeleton';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';

export function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('technology');

  const categories = ['technology', 'science', 'business'];

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      try {
        const data = await newsApi.getNews(category);
        setArticles(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, [category]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Newspaper className="text-blue-500" /> Tech News
          </h1>
          <p className="text-[var(--muted)] mt-1">Latest updates in AI, startups, and programming.</p>
        </div>
        
        <div className="flex gap-2 bg-[var(--card)] p-1 rounded-lg border border-[var(--border)]">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-md text-sm capitalize transition-colors ${
                category === c ? 'bg-blue-500 text-white shadow-sm' : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="flex flex-col space-y-4">
              <Skeleton className="h-48 w-full rounded-lg" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <Card key={idx} className="flex flex-col h-full hover:border-blue-500 transition-colors group">
              {article.urlToImage ? (
                <img 
                  src={article.urlToImage} 
                  alt={article.title} 
                  className="h-48 w-full object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="h-48 w-full bg-[var(--bg)] rounded-lg mb-4 flex items-center justify-center text-[var(--muted)]">
                  <Newspaper size={48} className="opacity-20" />
                </div>
              )}
              <div className="flex-1 flex flex-col">
                <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-blue-500 transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--muted)] line-clamp-3 mb-4 flex-1">
                  {article.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border)]">
                  <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                    <span className="font-medium text-[var(--text)]">{article.source.name}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                  <a href={article.url} target="_blank" rel="noopener noreferrer">
                    <Button variant="ghost" className="p-2 h-auto text-blue-500"><ExternalLink size={16} /></Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
