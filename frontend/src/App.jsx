import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { PortfolioOverlays } from './components/PortfolioOverlays';
import { PortfolioProvider } from './context/PortfolioContext';
import { AdminPage } from './pages/AdminPage';
import { BuildsPage } from './pages/BuildsPage';
import { ContactPage } from './pages/ContactPage';
import { GraphicsPage } from './pages/GraphicsPage';
import { OverviewPage } from './pages/OverviewPage';
import { WritingPage } from './pages/WritingPage';

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <div className="min-h-screen bg-[#1C2023] text-[#F7F2E7] font-body antialiased selection:bg-[#1A9C74] selection:text-[#F7F2E7]">
          <Navigation />

          <main className="lg:pl-[240px]">
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/builds" element={<BuildsPage />} />
              <Route path="/graphics" element={<GraphicsPage />} />
              <Route path="/writing" element={<WritingPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <PortfolioOverlays />
        </div>
      </PortfolioProvider>
    </BrowserRouter>
  );
}
