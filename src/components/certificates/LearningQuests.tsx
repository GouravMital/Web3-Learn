import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import { Gamepad2, Trophy, Target, Clock, Zap, Star, TrendingUp, Award } from 'lucide-react';

interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: number;
  points: number;
  completed: boolean;
  progress: number;
  type: 'quiz' | 'game' | 'task';
}

interface UserStats {
  level: number;
  experience: number;
  streak: number;
  totalPoints: number;
  completedQuests: number;
}

export default function LearningQuests() {
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: '1',
      title: 'Web3 Fundamentals Quiz',
      description: 'Test your knowledge of basic Web3 concepts',
      difficulty: 'Easy',
      duration: 10,
      points: 100,
      completed: false,
      progress: 0,
      type: 'quiz'
    },
    {
      id: '2',
      title: 'Smart Contract Basics',
      description: 'Learn the fundamentals of smart contract development',
      difficulty: 'Medium',
      duration: 15,
      points: 200,
      completed: false,
      progress: 0,
      type: 'game'
    },
    {
      id: '3',
      title: 'DeFi Protocol Exploration',
      description: 'Explore different DeFi protocols and their use cases',
      difficulty: 'Hard',
      duration: 20,
      points: 300,
      completed: false,
      progress: 0,
      type: 'task'
    },
    {
      id: '4',
      title: 'NFT Creation Workshop',
      description: 'Create your first NFT and understand the process',
      difficulty: 'Medium',
      duration: 25,
      points: 250,
      completed: true,
      progress: 100,
      type: 'game'
    },
    {
      id: '5',
      title: 'Blockchain Security Challenge',
      description: 'Identify security vulnerabilities in smart contracts',
      difficulty: 'Hard',
      duration: 30,
      points: 400,
      completed: false,
      progress: 25,
      type: 'quiz'
    }
  ]);

  const [userStats, setUserStats] = useState<UserStats>({
    level: 3,
    experience: 750,
    streak: 5,
    totalPoints: 1250,
    completedQuests: 4
  });

  const [activeQuest, setActiveQuest] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return <Target className="w-4 h-4" />;
      case 'game': return <Gamepad2 className="w-4 h-4" />;
      case 'task': return <Trophy className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const startQuest = (questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (quest) {
      setActiveQuest(questId);
      if (quest.type === 'game') {
        setGameStarted(true);
        toast.success(`Starting ${quest.title}!`);
      } else {
        toast.info(`Quest "${quest.title}" started!`);
      }
    }
  };

  const completeQuest = (questId: string) => {
    setQuests(prev => prev.map(quest => 
      quest.id === questId 
        ? { ...quest, completed: true, progress: 100 }
        : quest
    ));
    
    setUserStats(prev => ({
      ...prev,
      experience: prev.experience + 100,
      totalPoints: prev.totalPoints + (quests.find(q => q.id === questId)?.points || 0),
      completedQuests: prev.completedQuests + 1,
      streak: prev.streak + 1
    }));
    
    setActiveQuest(null);
    setGameStarted(false);
    toast.success('Quest completed! Certificate earned!');
  };

  const getCertificateForQuest = (questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (quest && quest.completed) {
      toast.success(`Certificate generated for "${quest.title}"!`);
      // Here you would navigate to certificate generator with quest data
    }
  };

  const experienceToNextLevel = (userStats.level + 1) * 1000;
  const experienceProgress = (userStats.experience % 1000) / 10;

  return (
    <div className="space-y-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-6 h-6" />
          Learning Quests & Games
        </CardTitle>
        <CardDescription>
          Complete interactive quests to earn certificates and level up your Web3 skills
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* User Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Level</p>
                <p className="text-xl font-bold">{userStats.level}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Zap className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Experience</p>
                <p className="text-xl font-bold">{userStats.experience}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-xl font-bold">{userStats.streak} days</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Star className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Points</p>
                <p className="text-xl font-bold">{userStats.totalPoints}</p>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Experience Progress */}
        <Card className="p-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Level {userStats.level} Progress</span>
              <span>{userStats.experience % 1000} / 1000 XP</span>
            </div>
            <Progress value={experienceProgress} className="w-full" />
          </div>
        </Card>
        
        {/* Active Quest Alert */}
        {activeQuest && (
          <Alert>
            <Gamepad2 className="w-4 h-4" />
            <AlertDescription>
              Active quest: {quests.find(q => q.id === activeQuest)?.title}
              <Button
                variant="outline"
                size="sm"
                onClick={() => completeQuest(activeQuest)}
                className="ml-4"
              >
                Complete Quest
              </Button>
            </AlertDescription>
          </Alert>
        )}
        
        {/* Quests List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Available Quests</h3>
          
          <div className="grid gap-4">
            {quests.map((quest) => (
              <Card key={quest.id} className={`p-4 ${quest.completed ? 'bg-green-50 border-green-200' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(quest.type)}
                      <h4 className="font-semibold">{quest.title}</h4>
                      <Badge className={getDifficultyColor(quest.difficulty)}>
                        {quest.difficulty}
                      </Badge>
                      {quest.completed && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Completed
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">{quest.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{quest.duration} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>{quest.points} points</span>
                      </div>
                    </div>
                    
                    {quest.progress > 0 && quest.progress < 100 && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Progress</span>
                          <span>{quest.progress}%</span>
                        </div>
                        <Progress value={quest.progress} className="w-full" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-4">
                    {!quest.completed ? (
                      <Button
                        onClick={() => startQuest(quest.id)}
                        disabled={activeQuest !== null}
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <Gamepad2 className="w-4 h-4" />
                        Start
                      </Button>
                    ) : (
                      <Button
                        onClick={() => getCertificateForQuest(quest.id)}
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <Award className="w-4 h-4" />
                        Certificate
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Game Integration */}
        {gameStarted && (
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2 className="w-6 h-6" />
                3D Learning Environment
              </CardTitle>
              <CardDescription>
                Interactive 3D game for hands-on Web3 learning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center border-2 border-dashed border-blue-300">
                <div className="text-center space-y-4">
                  <Gamepad2 className="w-16 h-16 mx-auto text-blue-600" />
                  <div>
                    <p className="text-lg font-semibold text-blue-800">3D Learning Environment</p>
                    <p className="text-sm text-blue-600">Interactive Voxel World Loading...</p>
                  </div>
                  <Button
                    onClick={() => {
                      toast.info('3D game would launch here with React Three Fiber');
                      completeQuest(activeQuest!);
                    }}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Complete Interactive Lesson
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </div>
  );
}