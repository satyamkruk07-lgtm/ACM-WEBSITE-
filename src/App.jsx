import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import UpcomingEvents from './pages/UpcomingEvents';
import PastEvents from './pages/PastEvents';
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
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
