import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gamepad2 } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

const games = [
  {
    id: 1,
    title: 'Generational Trivia',
    description: 'Test your knowledge of different eras. How much do you know about the 60s, 80s, or 2000s?',
    imageId: 'game-1',
  },
  {
    id: 2,
    title: 'Digital Checkers',
    description: 'A classic game for all ages. Challenge someone to a friendly match.',
    imageId: 'game-2',
  },
  {
    id: 3,
    title: 'Shared Jigsaw Puzzle',
    description: 'Work together to complete a beautiful digital jigsaw puzzle. A great cooperative activity.',
    imageId: 'game-3',
  },
];

export default function GamesCornerPage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <div className="flex items-center gap-4">
           <Gamepad2 className="size-8 text-primary" />
           <h1 className="text-3xl font-bold tracking-tight font-headline">
             Games Corner
           </h1>
        </div>
        <p className="text-muted-foreground mt-2">
          Play, connect, and have fun with these intergenerational games.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => {
          const image = placeholderImages.placeholderImages.find(
            (img) => img.id === game.imageId
          );
          return (
            <Card key={game.id} className="flex flex-col">
              {image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{game.title}</CardTitle>
                <CardDescription>{game.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Button className="w-full">Play Now</Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
