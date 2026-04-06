import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar, Footer } from './components/Layout';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import GearStore from './pages/GearStore';
import Spotlight from './pages/Spotlight';
import Resources from './pages/Resources';
import Monetization from './pages/Monetization';
import CasinoGuide from './pages/CasinoGuide';
import About from './pages/About';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/gear" element={<GearStore />} />
            <Route path="/gear/:category" element={<GearStore />} />
            <Route path="/spotlight" element={<Spotlight />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/monetization" element={<Monetization />} />
            <Route path="/casino-streaming" element={<CasinoGuide />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
