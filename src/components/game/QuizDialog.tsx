import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertCircle, ExternalLink } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface QuizDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  question: string;
  options: string[];
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  onSubmit: () => void;
  showResult: boolean;
  isCorrect: boolean;
  explanation: string;
  youtubeQuery: string;
  isLoading: boolean;
  conceptLabel: string;
}

export default function QuizDialog({
  open,
  onOpenChange,
  question,
  options,
  selectedAnswer,
  onSelectAnswer,
  onSubmit,
  showResult,
  isCorrect,
  explanation,
  youtubeQuery,
  isLoading,
  conceptLabel,
}: QuizDialogProps) {
  const handleWatchVideo = () => {
    const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(youtubeQuery)}`;
    window.open(youtubeUrl, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {showResult ? (isCorrect ? '✅ Correct!' : '❌ Incorrect') : `Quiz: ${conceptLabel}`}
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="py-8 text-center text-muted-foreground">
            Generating quiz question...
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-foreground font-medium">{question}</p>

            {!showResult ? (
              <>
                <RadioGroup value={selectedAnswer?.toString()} onValueChange={(val) => onSelectAnswer(parseInt(val))}>
                  {options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-accent">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                <Button 
                  onClick={onSubmit} 
                  disabled={selectedAnswer === null}
                  className="w-full"
                >
                  Submit Answer
                </Button>
              </>
            ) : (
              <>
                <Alert variant={isCorrect ? "default" : "destructive"}>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {explanation}
                  </AlertDescription>
                </Alert>

                {!isCorrect && (
                  <div className="space-y-3">
                    <Button 
                      onClick={handleWatchVideo}
                      variant="outline"
                      className="w-full"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Watch Tutorial on YouTube
                    </Button>
                    <p className="text-sm text-muted-foreground text-center">
                      After watching, you'll get a new question to try again!
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
