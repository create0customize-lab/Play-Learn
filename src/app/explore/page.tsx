import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  BrainCircuit,
  GitFork,
  Lightbulb,
  Rocket,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const features = [
  {
    title: 'QuizWiz',
    description:
      'Generate a 20-question quiz from any topic. Test your knowledge, get a score, and see detailed feedback on your answers.',
    href: '/explore/quiz-wiz',
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
  },
  {
    title: 'AI Interviewer',
    description:
      'Prepare for your next interview. Our AI asks relevant questions on your chosen topic and provides constructive feedback.',
    href: '/explore/interviewer',
    icon: <UserCheck className="h-8 w-8 text-primary" />,
  },
  {
    title: "Devil's Advocate",
    description:
      'Sharpen your debating skills. Present an argument and our AI will challenge your viewpoint with counter-arguments.',
    href: '/explore/devils-advocate',
    icon: <GitFork className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Tech Fact Finder',
    description:
      'Stay ahead of the curve. Get insights into upcoming technologies and discover valuable resources available for students.',
    href: '/explore/fact-finder',
    icon: <Rocket className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Reasoning Challenges',
    description:
      'Test your critical thinking with mathematical, logical, and tricky reasoning questions, with explanations for every answer.',
    href: '/explore/reasoning-challenge',
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
  },
];

export default function ExplorePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <PageHeader
        title="Explore Our Features"
        description="A suite of AI-powered tools designed to make learning interactive and fun."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader className="flex-row items-start gap-4">
              {feature.icon}
              <div>
                <CardTitle>{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={feature.href}>Launch</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
