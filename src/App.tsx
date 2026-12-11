import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AtelierProvider } from './context/AtelierContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { CollectionPage } from './pages/CollectionPage';
import { FragranceDetailPage } from './pages/FragranceDetailPage';
import { HeritagePage } from './pages/HeritagePage';
import { PerfumeryPage } from './pages/PerfumeryPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AtelierProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/fragrance/:slug" element={<FragranceDetailPage />} />
              <Route path="/heritage" element={<HeritagePage />} />
              <Route path="/perfumery" element={<PerfumeryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AtelierProvider>
    </MotionConfig>
  );
}

export default App;
