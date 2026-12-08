import EventGallery from '../components/EventGallery';
import { usePageMeta } from '../hooks/usePageMeta';

const Gallery = () => {
  usePageMeta(
    'Moments That Matter – Gallery',
    'Explore official event photographs and chapter highlights from ACM Student Chapter – Shivalik College of Engineering.'
  );

  return (
    <div className="pt-16 min-h-screen">
      <EventGallery headingAs="h1" />
    </div>
  );
};

export default Gallery;
