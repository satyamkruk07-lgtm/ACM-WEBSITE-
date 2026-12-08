import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/Layout';
import GlobalBackground from './components/GlobalBackground';
import EventPopup from './components/EventPopup';
import Home from './pages/Home';

const Events = lazy(() => import('./pages/Events'));
const EventDetail = lazy(() => import('./pages/EventDetail'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Gallery = lazy(() => import('./pages/Gallery'));
const UpcomingEvents = lazy(() => import('./pages/UpcomingEvents'));
const PastEvents = lazy(() => import('./pages/PastEvents'));
const OurTeam = lazy(() => import('./pages/OurTeam'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center pt-32">
    <div className="text-sm font-mono text-secondary tracking-widest uppercase">Loading...</div>
  </div>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <GlobalBackground />
        <EventPopup />
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:eventId" element={<EventDetail />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/upcoming-events" element={<UpcomingEvents />} />
              <Route path="/past-events" element={<PastEvents />} />
              <Route path="/our-team" element={<OurTeam />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </MotionConfig>
  );
}

export default App;
