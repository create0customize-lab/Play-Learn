'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { Rocket } from 'lucide-react';

const techFacts = [
  {
    title: 'Quantum Computing',
    fact: "Quantum computers don't use bits, but 'qubits'. A qubit can be a 1, a 0, or both at the same time (superposition), allowing them to solve complex problems much faster than classical computers.",
  },
  {
    title: 'Generative AI',
    fact: 'Models like GPT-4 are part of a field called Generative AI. They learn patterns from vast amounts of data and can then generate new, original content, from text and images to code and music.',
  },
  {
    title: 'GitHub Student Developer Pack',
    fact: 'Students can get free access to a huge collection of developer tools and resources, including cloud hosting, domain names, and premium software, through the GitHub Student Developer Pack.',
  },
  {
    title: 'Edge Computing',
    fact: 'Instead of sending data to a distant cloud, edge computing processes data closer to where it is generated. This reduces latency and is crucial for technologies like self-driving cars and IoT devices.',
  },
  {
    title: 'Free Software for Students',
    fact: 'Many companies like Autodesk (for CAD software), JetBrains (for IDEs), and Microsoft (with Azure for Students) offer their professional software for free to eligible students.',
  },
  {
    title: 'Augmented Reality (AR)',
    fact: "AR overlays digital information onto the real world, unlike Virtual Reality (VR) which creates a completely artificial environment. You've likely used AR in apps like Pokémon GO or Snapchat filters.",
  },
];

export function FactFinderClient() {
  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  const showNextFact = () => {
    setCurrentFactIndex((prevIndex) => (prevIndex + 1) % techFacts.length);
  };

  const fact = techFacts[currentFactIndex];

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <PageHeader
        title="Tech Fact Finder"
        description="Get quick insights into upcoming tech and free resources for students."
      />
      <div className="max-w-2xl mx-auto">
        <Card className="min-h-[250px] flex flex-col">
          <CardHeader className="flex-row items-center gap-4">
            <Rocket className="w-8 h-8 text-primary" />
            <CardTitle>{fact.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-lg text-foreground">{fact.fact}</p>
          </CardContent>
        </Card>
        <div className="flex justify-center mt-8">
          <Button onClick={showNextFact} size="lg">
            Show Another Fact
          </Button>
        </div>
      </div>
    </div>
  );
}
