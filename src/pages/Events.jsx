import EventsSection from '../components/EventsSection';
import { usePageMeta } from '../hooks/usePageMeta';

const Events = () => {
  usePageMeta(
    'Events & Activities',
    'Discover the events, workshops and initiatives of ACM Student Chapter – Shivalik College of Engineering from February to November 2026.'
  );

  return (
    <div className="pt-16 min-h-screen">
      <EventsSection showDirectoryLink={false} headingAs="h1" />
    </div>
  );
};

export default Events;
