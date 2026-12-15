import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { PortfolioOverlays } from './components/PortfolioOverlays';
import { PortfolioProvider } from './context/PortfolioContext';
import { AdminPage } from './pages/AdminPage';
import { BuildsPage } from './pages/BuildsPage';
import { ContactPage } from './pages/ContactPage';
import { GraphicsPage } from './pages/GraphicsPage';
import { OverviewPage } from './pages/OverviewPage';
import { WritingPage } from './pages/WritingPage';

function RouteTransition() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div key={location.pathname} className="route-transition">
      <Routes location={location}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/builds" element={<BuildsPage />} />
        <Route path="/graphics" element={<GraphicsPage />} />
        <Route path="/writing" element={<WritingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <div className="min-h-screen bg-[#1C2023] text-[#F7F2E7] font-body antialiased selection:bg-[#1A9C74] selection:text-[#F7F2E7]">
          <Navigation />

          <main className="lg:pl-[240px]">
            <RouteTransition />
          </main>

          <PortfolioOverlays />
        </div>
      </PortfolioProvider>
    </BrowserRouter>
  );
}
