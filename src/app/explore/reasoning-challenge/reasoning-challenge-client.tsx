'use client';

import { useState } from 'react';
import {
  generateReasoningChallenge,
  type ReasoningChallengeOutput,
} from '@/ai/flows/reasoning-challenge-generator';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

type ChallengeState = 'setup' | 'question' | 'feedback';
type ChallengeTopic = 'mathematical' | 'logical' | 'tricky';

export function ReasoningChallengeClient() {
  const [challenge, setChallenge] = useState<ReasoningChallengeOutput | null>(
    null
  );
  const [userAnswer, setUserAnswer] = useState('');
  const [state, setState] = useState<ChallengeState>('setup');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateChallenge = async (topic: ChallengeTopic) => {
    setIsLoading(true);
    setChallenge(null);
    setUserAnswer('');
    try {
      const result = await generateReasoningChallenge({ topic });
      setChallenge(result);
      setState('question');
    } catch (error) {
      console.error('Failed to generate challenge:', error);
      toast({
        variant: 'destructive',
        title: 'Challenge Generation Failed',
        description: 'Please try again.',
      });
      setState('setup');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!challenge || !userAnswer.trim()) {
        toast({ title: "Please enter an answer.", variant: 'destructive'});
        return;
    };
    setIsLoading(true);
    try {
      const result = await generateReasoningChallenge({
        topic: challenge.question, // Using question as context, can be refined
        userAnswer,
      });
      setChallenge(result);
      setState('feedback');
    } catch (error) {
      console.error('Failed to get feedback:', error);
      toast({
        variant: 'destructive',
        title: 'Feedback Failed',
        description: 'Could not get feedback on your answer.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleTryAnother = () => {
    setState('setup');
    setChallenge(null);
    setUserAnswer('');
  }

  const renderContent = () => {
    if (isLoading && state === 'setup') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[20vh]">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-muted-foreground">Generating your challenge...</p>
            </div>
          );
    }

    switch (state) {
      case 'setup':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Choose a Challenge</CardTitle>
              <CardDescription>
                Select a category to test your reasoning skills.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button onClick={() => handleGenerateChallenge('logical')}>
                Logical
              </Button>
              <Button onClick={() => handleGenerateChallenge('mathematical')}>
                Mathematical
              </Button>
              <Button onClick={() => handleGenerateChallenge('tricky')}>
                Tricky
              </Button>
            </CardContent>
          </Card>
        );
      case 'question':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Here is your challenge:</CardTitle>
              <CardDescription className="text-lg text-foreground pt-2">
                {challenge?.question}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Your answer..."
                rows={4}
              />
            </CardContent>
            <CardContent className="flex justify-between">
              <Button onClick={handleSubmitAnswer} disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Submit Answer
              </Button>
              <Button variant="ghost" onClick={handleTryAnother}>Try another category</Button>
            </CardContent>
          </Card>
        );
      case 'feedback':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="text-accent" /> AI Feedback</CardTitle>
              <CardDescription className="text-lg text-foreground pt-2">
                {challenge?.question}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Your Answer:</h3>
                <p className="p-3 bg-muted rounded-md">{userAnswer}</p>
              </div>
              <div>
                <h3 className="font-semibold">Feedback:</h3>
                <p className="p-3 bg-muted rounded-md">{challenge?.feedback}</p>
              </div>
               <div>
                <h3 className="font-semibold">Correct Answer:</h3>
                <p className="p-3 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-800 rounded-md">{challenge?.answer}</p>
              </div>
            </CardContent>
            <CardContent>
              <Button onClick={handleTryAnother}>
                Play Again
              </Button>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <PageHeader
        title="Reasoning Challenges"
        description="Solve mathematical, logical, and tricky questions from our AI."
      />
      <div className="max-w-2xl mx-auto">{renderContent()}</div>
    </div>
  );
}
