import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PageHeader } from '@/components/page-header';

const teamMembers = [
  { name: 'Sangeetha', role: 'Team Leader', imageId: 'team-sangeetha' },
  {
    name: 'Vidyadhar',
    role: 'Idea and Management',
    imageId: 'team-vidyadhar',
  },
  { name: 'Karan', role: 'Developer', imageId: 'team-karan' },
  { name: 'Ashish', role: 'AI & Ideas', imageId: 'team-ashish' },
  { name: 'Maheen', role: 'Presentation', imageId: 'team-maheen' },
  { name: 'Saleem', role: 'Documentary', imageId: 'team-saleem' },
  { name: 'Ayaan', role: 'Documentary', imageId: 'team-ayaan' },
];

export default function AboutPage() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
      <PageHeader
        title="Meet Our Team"
        description="The creative minds behind PlayLearn Adventures."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {teamMembers.map((member) => {
          const memberImage = getImage(member.imageId);
          return (
            <Card
              key={member.name}
              className="text-center overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <CardHeader className="p-0">
                {memberImage && (
                  <div className="aspect-square relative">
                    <Image
                      src={memberImage.imageUrl}
                      alt={`Portrait of ${member.name}`}
                      fill
                      className="object-cover"
                      data-ai-hint={memberImage.imageHint}
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl font-bold">
                  {member.name}
                </CardTitle>
                <p className="text-primary">{member.role}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
