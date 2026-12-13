import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { I18nProvider } from '@/lib/i18n';
import { Layout } from '@/components/layout/Layout';
import { Loader } from '@/components/ui/Loader';
import { CookieNotice } from '@/components/layout/CookieNotice';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Menu from '@/pages/Menu';
import Gallery from '@/pages/Gallery';
import Facilities from '@/pages/Facilities';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <BrowserRouter>
          <Loader />
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/facilities" element={<Facilities />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
          <CookieNotice />
        </BrowserRouter>
      </I18nProvider>
    </MotionConfig>
  );
}
