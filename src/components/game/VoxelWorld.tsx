import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PointerLockControls, Sky } from '@react-three/drei';
import { Vector3 } from 'three';
import * as THREE from 'three';
import QuizDialog from './QuizDialog';
import { useQuizLogic } from '@/hooks/useQuizLogic';
import { toast } from 'sonner';

// Voxel block component
function Block({ position, color, onClick }: { position: [number, number, number]; color: string; onClick?: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={hovered ? '#88ccff' : color} 
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}

// Educational collectible items
function CollectibleItem({ 
  position, 
  label, 
  onCollect, 
  failed 
}: { 
  position: [number, number, number]; 
  label: string; 
  onCollect: () => void;
  failed: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position} onClick={onCollect}>
      <octahedronGeometry args={[0.3]} />
      <meshStandardMaterial 
        color={failed ? "#ff0000" : "#ffd700"} 
        emissive={failed ? "#aa0000" : "#ffaa00"} 
        emissiveIntensity={0.5} 
      />
    </mesh>
  );
}

// Generate a simple voxel terrain
function generateTerrain() {
  const blocks: Array<{ position: [number, number, number]; color: string; type: string }> = [];
  const size = 20;
  
  // Ground layer
  for (let x = -size; x < size; x++) {
    for (let z = -size; z < size; z++) {
      const height = Math.floor(Math.random() * 3);
      for (let y = 0; y <= height; y++) {
        const distance = Math.sqrt(x * x + z * z);
        let color = '#4ade80'; // Grass green
        
        if (y < height) {
          color = '#92400e'; // Dirt brown
        }
        
        // Create a path
        if (Math.abs(x) < 2 && Math.abs(z) < size) {
          color = '#fbbf24'; // Path yellow
        }
        
        blocks.push({ position: [x, y - 1, z], color, type: 'terrain' });
      }
    }
  }
  
  return blocks;
}

// Player camera controller with WASD movement
function Player() {
  const controlsRef = useRef<any>(null);
  const [moveForward, setMoveForward] = useState(false);
  const [moveBackward, setMoveBackward] = useState(false);
  const [moveLeft, setMoveLeft] = useState(false);
  const [moveRight, setMoveRight] = useState(false);

  // Keyboard event listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          setMoveForward(true);
          break;
        case 'KeyS':
        case 'ArrowDown':
          setMoveBackward(true);
          break;
        case 'KeyA':
        case 'ArrowLeft':
          setMoveLeft(true);
          break;
        case 'KeyD':
        case 'ArrowRight':
          setMoveRight(true);
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          setMoveForward(false);
          break;
        case 'KeyS':
        case 'ArrowDown':
          setMoveBackward(false);
          break;
        case 'KeyA':
        case 'ArrowLeft':
          setMoveLeft(false);
          break;
        case 'KeyD':
        case 'ArrowRight':
          setMoveRight(false);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Movement logic
  useFrame((state) => {
    if (!controlsRef.current) return;

    const camera = state.camera;
    const speed = 0.1;

    const direction = new Vector3();
    const frontVector = new Vector3(0, 0, Number(moveBackward) - Number(moveForward));
    const sideVector = new Vector3(Number(moveLeft) - Number(moveRight), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(speed)
      .applyEuler(camera.rotation);

    camera.position.add(direction);

    // Keep player above ground
    if (camera.position.y < 1) {
      camera.position.y = 1;
    }
  });

  return (
    <PointerLockControls 
      ref={controlsRef}
      selector="#instructions"
    />
  );
}

export default function VoxelWorld() {
  const [terrain] = useState(() => generateTerrain());
  const [score, setScore] = useState(0);
  const [collectedItems, setCollectedItems] = useState<string[]>([]);
  const [failedItems, setFailedItems] = useState<string[]>([]);
  const [activeQuizItem, setActiveQuizItem] = useState<string | null>(null);
  const [quizDialogOpen, setQuizDialogOpen] = useState(false);
  
  const {
    quizData,
    selectedAnswer,
    showResult,
    isCorrect,
    isLoading,
    hasWatchedVideo,
    setSelectedAnswer,
    setHasWatchedVideo,
    generateQuiz,
    submitAnswer,
    resetQuiz,
  } = useQuizLogic();

  const web3Items = [
    { id: 'wallet', position: [5, 2, 5] as [number, number, number], label: 'Wallet', concept: 'Web3 Wallet and cryptocurrency storage' },
    { id: 'blockchain', position: [-5, 2, 5] as [number, number, number], label: 'Blockchain', concept: 'Blockchain technology and decentralized ledgers' },
    { id: 'smartcontract', position: [0, 2, 10] as [number, number, number], label: 'Smart Contract', concept: 'Smart contracts and self-executing code' },
    { id: 'nft', position: [8, 2, -5] as [number, number, number], label: 'NFT', concept: 'NFTs and non-fungible tokens' },
  ];

  const handleCollect = (item: typeof web3Items[0]) => {
    if (collectedItems.includes(item.id)) return;
    
    setActiveQuizItem(item.id);
    setQuizDialogOpen(true);
    const isRetry = failedItems.includes(item.id);
    generateQuiz(item.concept, isRetry);
  };

  useEffect(() => {
    if (showResult && quizDialogOpen) {
      if (isCorrect) {
        setTimeout(() => {
          setCollectedItems([...collectedItems, activeQuizItem!]);
          setScore(score + 100);
          setFailedItems(failedItems.filter(id => id !== activeQuizItem));
          toast.success(`✨ Collected: ${web3Items.find(i => i.id === activeQuizItem)?.label}`);
          setQuizDialogOpen(false);
          resetQuiz();
          setActiveQuizItem(null);
        }, 2000);
      } else {
        if (!failedItems.includes(activeQuizItem!)) {
          setFailedItems([...failedItems, activeQuizItem!]);
        }
        setTimeout(() => {
          if (!hasWatchedVideo) {
            setHasWatchedVideo(true);
          } else {
            setQuizDialogOpen(false);
            resetQuiz();
            setActiveQuizItem(null);
          }
        }, 3000);
      }
    }
  }, [showResult, isCorrect, quizDialogOpen]);

  return (
    <div className="relative w-full h-screen bg-background">
      {/* Instructions overlay */}
      <div className="absolute top-4 left-4 z-10 bg-card/90 backdrop-blur-sm p-4 rounded-lg border border-border max-w-md">
        <h2 className="text-lg font-bold text-foreground mb-2">🎮 Web3 Learning World</h2>
        <div id="instructions" className="text-sm text-muted-foreground space-y-1 cursor-pointer">
          <p>Click here to start exploring!</p>
          <p>• WASD or Arrow Keys to move</p>
          <p>• Mouse to look around</p>
          <p>• Click golden crystals to learn Web3 concepts</p>
          <p>• ESC to unlock mouse</p>
        </div>
      </div>

      {/* Score display */}
      <div className="absolute top-4 right-4 z-10 bg-card/90 backdrop-blur-sm p-4 rounded-lg border border-border">
        <div className="text-foreground font-bold text-xl">Score: {score}</div>
        <div className="text-sm text-muted-foreground mt-2">
          Collected: {collectedItems.length}/{web3Items.length}
        </div>
      </div>

      {/* Knowledge panel */}
      {collectedItems.length > 0 && (
        <div className="absolute bottom-4 left-4 z-10 bg-card/90 backdrop-blur-sm p-4 rounded-lg border border-border max-w-sm">
          <h3 className="text-foreground font-bold mb-2">📚 Learned Concepts:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            {collectedItems.map(id => (
              <li key={id}>✓ {web3Items.find(i => i.id === id)?.label}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 5, 10], fov: 75 }}
        className="w-full h-full"
      >
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        <Player />
        
        {/* Render terrain */}
        {terrain.map((block, i) => (
          <Block key={i} position={block.position} color={block.color} />
        ))}
        
        {/* Render collectible Web3 items */}
        {web3Items.map(item => 
          !collectedItems.includes(item.id) && (
            <CollectibleItem
              key={item.id}
              position={item.position}
              label={item.label}
              onCollect={() => handleCollect(item)}
              failed={failedItems.includes(item.id)}
            />
          )
        )}
        
        {/* Ground plane for shadows */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <shadowMaterial opacity={0.3} />
        </mesh>
      </Canvas>

      {/* Quiz Dialog */}
      {activeQuizItem && quizData && (
        <QuizDialog
          open={quizDialogOpen}
          onOpenChange={setQuizDialogOpen}
          question={quizData.question}
          options={quizData.options}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={setSelectedAnswer}
          onSubmit={submitAnswer}
          showResult={showResult}
          isCorrect={isCorrect}
          explanation={quizData.explanation}
          youtubeQuery={quizData.youtubeQuery}
          isLoading={isLoading}
          conceptLabel={web3Items.find(i => i.id === activeQuizItem)?.label || ''}
        />
      )}
    </div>
  );
}
