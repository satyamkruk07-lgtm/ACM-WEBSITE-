import StudentAchievements from '../components/StudentAchievements';
import { usePageMeta } from '../hooks/usePageMeta';

const Achievements = () => {
  usePageMeta(
    'Student Achievements',
    'Celebrating excellence, recognizing student talent and inspiring the next generation at ACM Student Chapter – Shivalik College of Engineering.'
  );

  return (
    <div className="pt-16 min-h-screen">
      <StudentAchievements headingAs="h1" />
    </div>
  );
};

export default Achievements;
