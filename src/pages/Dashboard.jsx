import { useSelector } from 'react-redux';
import HeroSlider from './Home/HeroSlider';
export function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  
  return (
    <div className="space-y-4">
      <HeroSlider />
    </div>
  );
}
