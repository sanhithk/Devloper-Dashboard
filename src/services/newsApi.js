import axios from 'axios';

const MOCK_NEWS = [
  {
    title: 'React 19 Release Candidate is Here',
    description: 'The React team has announced the RC for React 19, bringing new features like Actions and useTransition.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&auto=format&fit=crop',
    publishedAt: new Date().toISOString(),
    source: { name: 'React Blog' }
  },
  {
    title: 'OpenAI announces GPT-4o',
    description: 'A new flagship model that can reason across audio, vision, and text in real time.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=400&auto=format&fit=crop',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    source: { name: 'AI News' }
  },
  {
    title: 'Tailwind CSS v4.0 Alpha',
    description: 'A new engine, built for speed and simplicity. The next generation of Tailwind is coming.',
    url: '#',
    urlToImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=400&auto=format&fit=crop',
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    source: { name: 'Tailwind Labs' }
  }
];

export const newsApi = {
  async getNews(category = 'technology') {
    const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
    
    // Fallback to mock data if no key is provided
    if (!API_KEY) {
      console.warn('No NewsAPI Key found. Using mock data.');
      return new Promise((resolve) => setTimeout(() => resolve(MOCK_NEWS), 1000));
    }

    try {
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?category=${category}&language=en&apiKey=${API_KEY}`
      );
      return response.data.articles;
    } catch (error) {
      console.error('News API Error:', error);
      throw new Error('Failed to fetch news');
    }
  }
};
