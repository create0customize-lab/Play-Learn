import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, GitFork, Lightbulb, Rocket, UserCheck } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Lightbulb className="w-8 h-8 text-accent" />,
    title: 'QuizWiz',
    description: 'Generate quizzes on any topic and test your knowledge.',
    href: '/explore/quiz-wiz',
  },
  {
    icon: <UserCheck className="w-8 h-8 text-accent" />,
    title: 'AI Interviewer',
    description: 'Practice interviews with an AI that gives you feedback.',
    href: '/explore/interviewer',
  },
  {
    icon: <GitFork className="w-8 h-8 text-accent" />,
    title: "Devil's Advocate",
    description: 'Sharpen your arguments by debating with an AI.',
    href: '/explore/devils-advocate',
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-accent" />,
    title: 'Reasoning Challenges',
    description: 'Solve logical, mathematical, and tricky questions.',
    href: '/explore/reasoning-challenge',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card/50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Welcome to PlayLearn Adventures
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Engage your mind with AI-powered challenges. From quizzes to
                  debates, there's always something new to learn and explore.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/explore">Explore Features</Link>
                </Button>
              </div>
            </div>
            <div className="hidden items-center justify-center lg:flex">
              <div className="relative">
                <BrainCircuit className="h-48 w-48 text-primary/10" />
                <Rocket className="absolute -top-4 -right-4 h-16 w-16 text-accent/20 -rotate-12" />
                <Lightbulb className="absolute -bottom-4 -left-4 h-16 w-16 text-primary/20 rotate-12" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Features to Spark Your Curiosity
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Dive into a variety of interactive learning tools designed to
                challenge and entertain.
              </p>
            </div>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href} className="group">
                <Card className="flex flex-col items-center text-center p-6 h-full hover:shadow-lg transition-shadow duration-300 group-hover:-translate-y-2">
                  <CardHeader>
                    {feature.icon}
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
