import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { PlayCircle } from 'lucide-react';

const tutorials = [
  {
    id: 1,
    title: 'Getting Started with Video Calls',
    author: 'Ben Carter',
    difficulty: 'Beginner',
    imageId: 'tutorial-1',
  },
  {
    id: 2,
    title: 'How to Send an Email with Attachments',
    author: 'Youthful Coder',
    difficulty: 'Beginner',
    imageId: 'tutorial-2',
  },
  {
    id: 3,
    title: 'Navigating Social Media Safely',
    author: 'Digital Native',
    difficulty: 'Intermediate',
    imageId: 'tutorial-3',
  },
];

export default function TutorialsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Digital Skills Tutorials
        </h1>
        <p className="text-muted-foreground">
          Learn new tech skills with these easy-to-follow guides.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((tutorial) => {
          const image = placeholderImages.placeholderImages.find(
            (img) => img.id === tutorial.imageId
          );
          return (
            <Card
              key={tutorial.id}
              className="group overflow-hidden cursor-pointer"
            >
              <div className="relative h-48 w-full">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <PlayCircle className="text-white/80 size-16 transition-transform duration-300 group-hover:scale-110" />
                </div>
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                   <CardTitle>{tutorial.title}</CardTitle>
                   <Badge
                    variant={
                      tutorial.difficulty === 'Beginner'
                        ? 'default'
                        : 'secondary'
                    }
                    className={tutorial.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-700 border-green-500/30' : 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30'}
                  >
                    {tutorial.difficulty}
                  </Badge>
                </div>
                <CardDescription>By {tutorial.author}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
