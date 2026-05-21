import React, { useState, useEffect } from 'react';
import { Cloud, Droplets, Wind, Sun, MapPin, Search } from 'lucide-react';
import { weatherApi } from '../../services/weatherApi';
import { Skeleton } from '../UI/Skeleton';

export function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('San Francisco'); // default

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  const fetchWeather = async (targetCity) => {
    setLoading(true);
    try {
      const data = await weatherApi.getWeather(targetCity);
      setWeather(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setCity(search);
      setSearch('');
    }
  };

  if (loading) {
    return (
      <div className="h-full flex flex-col gap-4">
        <Skeleton className="h-10 w-full rounded-full" />
        <Skeleton className="h-24 w-full rounded-xl flex-1" />
      </div>
    );
  }

  if (!weather) return <div className="text-center p-4">Error loading weather</div>;

  return (
    <div className="h-full flex flex-col justify-between">
      <form onSubmit={handleSearch} className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={16} />
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search city..." 
          className="w-full pl-9 pr-4 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </form>

      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-[var(--muted)] mb-1">
            <MapPin size={14} /> <span className="text-sm">{weather.name}</span>
          </div>
          <h2 className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</h2>
          <p className="text-sm text-[var(--muted)] capitalize">{weather.weather[0].description}</p>
        </div>
        
        <div className="text-yellow-500">
          {weather.weather[0].main === 'Clear' ? <Sun size={64} /> : <Cloud size={64} className="text-gray-400" />}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-6 border-t border-[var(--border)] pt-4">
        <div className="flex items-center gap-2">
          <Droplets size={16} className="text-blue-400" />
          <span className="text-sm">{weather.main.humidity}% Humidity</span>
        </div>
        <div className="flex items-center gap-2">
          <Wind size={16} className="text-blue-300" />
          <span className="text-sm">{weather.wind.speed} m/s Wind</span>
        </div>
      </div>
    </div>
  );
}
