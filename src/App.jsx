import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import UpcomingEvents from './pages/UpcomingEvents';
import PastEvents from './pages/PastEvents';
import OurTeam from './pages/OurTeam';
import GlobalBackground from './components/GlobalBackground';
import EventPopup from './components/EventPopup';

function App() {
  return (
    <Router>
      <GlobalBackground />
      <EventPopup />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upcoming-events" element={<UpcomingEvents />} />
          <Route path="/past-events" element={<PastEvents />} />
          <Route path="/our-team" element={<OurTeam />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
