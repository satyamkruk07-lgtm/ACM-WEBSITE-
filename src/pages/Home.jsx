import Hero from '../components/Hero';
import WelcomeMessage from '../components/WelcomeMessage';
import VisionMission from '../components/VisionMission';
import ChapterHighlights from '../components/ChapterHighlights';
import Timeline from '../components/Timeline';
import EventsSection from '../components/EventsSection';
import StudentAchievements from '../components/StudentAchievements';
import EventGallery from '../components/EventGallery';
import OrbitSystem from '../components/OrbitSystem';
import FacultyCoordinator from '../components/FacultyCoordinator';
import ExecutiveBoard from '../components/ExecutiveBoard';
import JoinACM from '../components/JoinACM';
import ContactSection from '../components/ContactSection';
import { usePageMeta } from '../hooks/usePageMeta';

const Home = () => {
  usePageMeta();

  return (
    <>
      <Hero />
      <WelcomeMessage />
      <VisionMission />
      <ChapterHighlights />
      <Timeline />
      <EventsSection />
      <StudentAchievements />
      <EventGallery />
      <OrbitSystem />
      <FacultyCoordinator />
      <ExecutiveBoard />
      <JoinACM />
      <ContactSection />
    </>
  );
};

export default Home;
