import React, { useState, useEffect } from 'react';
import { ExternalLink, Clock } from 'lucide-react';
import { newsApi } from '../../services/newsApi';
import { Skeleton } from '../UI/Skeleton';

export function NewsWidget() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const articles = await newsApi.getNews('technology');
        setNews(articles.slice(0, 3)); // Only show top 3 on widget
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex gap-4">
            <Skeleton className="w-16 h-16 rounded-md shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {news.map((article, idx) => (
        <a 
          key={idx} 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex gap-4 group hover:bg-[var(--bg)] p-2 -mx-2 rounded-lg transition-colors"
        >
          {article.urlToImage && (
            <img 
              src={article.urlToImage} 
              alt={article.title} 
              className="w-16 h-16 object-cover rounded-md shrink-0 border border-[var(--border)]"
            />
          )}
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold line-clamp-2 group-hover:text-blue-500 transition-colors">
              {article.title}
            </h4>
            <div className="flex items-center gap-2 mt-2 text-xs text-[var(--muted)]">
              <span className="truncate">{article.source.name}</span>
              <span className="flex items-center gap-1"><Clock size={12} /> {new Date(article.publishedAt).toLocaleDateString()}</span>
            </div>
          </div>
          <ExternalLink size={16} className="text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      ))}
    </div>
  );
}
