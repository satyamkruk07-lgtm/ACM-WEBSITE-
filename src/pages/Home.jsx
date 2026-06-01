import React from 'react';
import Hero from '../components/Hero';
import WelcomeMessage from '../components/WelcomeMessage';
import VisionMission from '../components/VisionMission';
import EventGallery from '../components/EventGallery';
import Timeline from '../components/Timeline';
import Statistics from '../components/Statistics';
import OrbitSystem from '../components/OrbitSystem';
import FacultyCoordinator from '../components/FacultyCoordinator';
import ExecutiveBoard from '../components/ExecutiveBoard';
import ProjectShowcase from '../components/ProjectShowcase';
import WallOfFame from '../components/WallOfFame';
import Testimonials from '../components/Testimonials';
import JoinACM from '../components/JoinACM';
import ContactSection from '../components/ContactSection';

const Home = () => {
  return (
    <>
      <Hero />
      <WelcomeMessage />
      <VisionMission />
      <EventGallery />
      <Timeline />
      <Statistics />
      <OrbitSystem />
      <FacultyCoordinator />
      <ExecutiveBoard />
      <ProjectShowcase />
      <WallOfFame />
      <Testimonials />
      <JoinACM />
      <ContactSection />
    </>
  );
};

export default Home;
