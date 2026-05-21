import axios from 'axios';

const getMockWeather = (city) => {
  // Generate pseudo-random deterministic temp based on city length so it stays consistent per city
  const baseTemp = 15 + (city.length % 15);
  const conditions = [
    { main: 'Clear', description: 'clear sky', icon: '01d' },
    { main: 'Clouds', description: 'scattered clouds', icon: '03d' },
    { main: 'Rain', description: 'light rain', icon: '10d' },
    { main: 'Snow', description: 'light snow', icon: '13d' }
  ];
  const condition = conditions[city.length % conditions.length];
  
  return {
    main: { temp: baseTemp, humidity: 40 + (city.length * 2) % 40 },
    weather: [condition],
    wind: { speed: 2 + (city.length % 5) },
    name: city
  };
};

export const weatherApi = {
  async getWeather(city = 'San Francisco') {
    const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
    
    // Fallback to mock data if no key is provided
    if (!API_KEY) {
      console.warn('No OpenWeather API Key found. Using mock data.');
      return new Promise((resolve) => setTimeout(() => resolve(getMockWeather(city)), 800));
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 401) {
        console.warn('OpenWeather API Key is unauthorized (it might still be activating). Falling back to mock data.');
        return new Promise((resolve) => setTimeout(() => resolve(getMockWeather(city)), 800));
      }
      console.error('Weather API Error:', error);
      throw new Error('Failed to fetch weather data');
    }
  }
};
