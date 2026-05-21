import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout/Layout';

import { Home } from './pages/Home';
import { GitHubAnalytics } from './pages/GitHubAnalytics';
import { CompetitiveProgramming } from './pages/CompetitiveProgramming';
import { News } from './pages/News';
import { Productivity } from './pages/Productivity';
import { Settings } from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="github" element={<GitHubAnalytics />} />
            <Route path="competitive" element={<CompetitiveProgramming />} />
            <Route path="news" element={<News />} />
            <Route path="productivity" element={<Productivity />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
