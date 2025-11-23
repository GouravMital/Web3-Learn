import VoxelWorld from '@/components/game/VoxelWorld';
import Navigation from '@/components/Navigation';

const Index = () => {
  return (
    <>
      <Navigation />
      <div className="w-full h-screen">
        <VoxelWorld />
      </div>
    </>
  );
};

export default Index;
