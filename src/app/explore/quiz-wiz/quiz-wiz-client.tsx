'use client';
import { useState } from 'react';
import {
  quizWizGenerator,
  type QuizWizGeneratorOutput,
} from '@/ai/flows/quiz-wiz-generator';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Loader2, XCircle } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { Progress } from '@/components/ui/progress';

type Question = QuizWizGeneratorOutput['questions'][0];
type GameState = 'setup' | 'playing' | 'results';

export function QuizWizClient() {
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [gameState, setGameState] = useState<GameState>('setup');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateQuiz = async () => {
    if (!topic.trim()) {
      toast({
        variant: 'destructive',
        title: 'Topic is required',
        description: 'Please enter a topic to generate the quiz.',
      });
      return;
    }
    setIsLoading(true);
    try {
      const result = await quizWizGenerator({ topic });
      if (result.questions && result.questions.length > 0) {
        setQuestions(result.questions);
        setGameState('playing');
      } else {
        throw new Error('No questions were generated.');
      }
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      toast({
        variant: 'destructive',
        title: 'Quiz Generation Failed',
        description: 'Could not generate a quiz for this topic. Please try another one.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setGameState('results');
    }
  };
  
  const resetGame = () => {
    setTopic('');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setGameState('setup');
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Generating your quiz...</p>
      </div>
    );
  }

  if (gameState === 'setup') {
    return (
      <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
        <PageHeader
          title="QuizWiz"
          description="Enter a topic, and our AI will generate a 20-question quiz for you."
        />
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Choose Your Topic</CardTitle>
              <CardDescription>
                Provide a topic or paste a paragraph for the AI to work with.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., The Roman Empire, JavaScript Promises, Photosynthesis..."
                rows={5}
              />
            </CardContent>
            <CardFooter>
              <Button onClick={handleGenerateQuiz} className="w-full" size="lg">
                Generate Quiz
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    const question = questions[currentQuestionIndex];
    return (
      <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
        <div className="max-w-2xl mx-auto">
           <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="mb-4" />
          <Card>
            <CardHeader>
              <CardTitle>
                Question {currentQuestionIndex + 1} / {questions.length}
              </CardTitle>
              <CardDescription className="text-lg pt-2 text-foreground">
                {question.question}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                onValueChange={handleAnswerSelect}
                value={userAnswers[currentQuestionIndex]}
                className="space-y-2"
              >
                {question.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="text-base">
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleNextQuestion}
                disabled={!userAnswers[currentQuestionIndex]}
                className="w-full"
              >
                {currentQuestionIndex < questions.length - 1
                  ? 'Next Question'
                  : 'See Results'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    );
  }

  if (gameState === 'results') {
    const score = questions.reduce((acc, question, index) => {
        return question.correctAnswer === userAnswers[index] ? acc + 1 : acc;
    }, 0);

    return (
        <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
            <PageHeader title="Quiz Results" description={`You scored ${score} out of ${questions.length}!`} />
            <div className="max-w-3xl mx-auto space-y-4">
                {questions.map((q, index) => {
                    const userAnswer = userAnswers[index];
                    const isCorrect = q.correctAnswer === userAnswer;
                    return (
                        <Card key={index} className={isCorrect ? 'border-green-500' : 'border-red-500'}>
                            <CardHeader>
                                <CardTitle className="text-base">{index + 1}. {q.question}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <p className="text-sm flex items-center">
                                    {isCorrect ? <CheckCircle className="w-4 h-4 mr-2 text-green-500" /> : <XCircle className="w-4 h-4 mr-2 text-red-500" />}
                                    Your answer: <span className={isCorrect ? 'font-bold' : 'line-through'}>{userAnswer}</span>
                                </p>
                                {!isCorrect && <p className="text-sm font-bold">Correct answer: {q.correctAnswer}</p>}
                            </CardContent>
                        </Card>
                    )
                })}
                <div className="text-center pt-8">
                     <Button onClick={resetGame} size="lg">Play Again</Button>
                </div>
            </div>
        </div>
    )
  }

  return null;
}
