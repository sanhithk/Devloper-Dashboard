# Developer Dashboard

A modern, frontend-only Developer Dashboard built with React, Tailwind CSS, Axios, React Router, and Recharts. This project serves as a professional portfolio piece showcasing API integration, modern UI/UX practices, and functional state management.

## Features

- **GitHub Analytics**: Search developers, view their stats, recent repositories, and language usage distribution (Recharts pie charts).
- **Weather Widget**: Real-time weather data with location search (OpenWeather API).
- **Tech News Feed**: Latest categorized technology news (NewsAPI).
- **Productivity Hub**:
  - Pomodoro Timer for focused work sessions.
  - Persistent Todo List using Local Storage.
  - Inspirational Programming Quotes.
- **Modern UI/UX**:
  - Dark/Light mode toggle.
  - Fully responsive layout.
  - Smooth animations and skeleton loaders.
  - Premium design using Tailwind CSS v4.

## Tech Stack

- **React 18** (Vite Template)
- **Tailwind CSS v4**
- **React Router** for navigation
- **Axios** for API requests
- **Recharts** for data visualization
- **Lucide React** for modern iconography

## Setup & Run Locally

1. Clone the repository and navigate to the project directory:
   ```bash
   git clone <repository-url>
   cd "Developer Dashboard"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your API keys (optional, fallback mock data is provided if keys are missing):
   ```env
   VITE_OPENWEATHER_KEY=your_openweather_api_key
   VITE_NEWS_API_KEY=your_news_api_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

This project is configured to be easily deployable on Vercel or Netlify. Simply link your GitHub repository, set the build command to `npm run build`, and the output directory to `dist`. Remember to add your environment variables to the deployment platform.
