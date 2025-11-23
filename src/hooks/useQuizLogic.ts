import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface QuizData {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  youtubeQuery: string;
}

export function useQuizLogic() {
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasWatchedVideo, setHasWatchedVideo] = useState(false);

  const generateQuiz = async (concept: string, isRetry = false) => {
    setIsLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);
    
    try {
      const { data, error } = await supabase.functions.invoke('generate-quiz', {
        body: { concept, isRetry }
      });

      if (error) throw error;
      setQuizData(data);
    } catch (error) {
      console.error('Error generating quiz:', error);
      toast.error('Failed to generate quiz. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || !quizData) return;

    const correct = selectedAnswer === quizData.correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (!correct) {
      setHasWatchedVideo(false);
    }
  };

  const resetQuiz = () => {
    setQuizData(null);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setHasWatchedVideo(false);
  };

  return {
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
  };
}
