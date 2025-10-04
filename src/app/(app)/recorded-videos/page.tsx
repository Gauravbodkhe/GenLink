import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { PlayCircle } from 'lucide-react';

const videos = [
  {
    id: 1,
    title: 'Storytelling Session: Life in the 50s',
    speaker: 'Eleanor Vance',
    duration: '45:12',
    imageId: 'video-1',
  },
  {
    id: 2,
    title: 'Workshop: Intro to Digital Photography',
    speaker: 'Ben Carter',
    duration: '1:02:30',
    imageId: 'video-2',
  },
  {
    id: 3,
    title: 'Live Q&A: Ask a Carpenter Anything',
    speaker: 'Arthur Pendelton',
    duration: '58:45',
    imageId: 'video-3',
  },
];

export default function RecordedVideosPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Recorded Videos
        </h1>
        <p className="text-muted-foreground">
          Catch up on past events, workshops, and storytelling sessions.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => {
          const image = placeholderImages.placeholderImages.find(
            (img) => img.id === video.imageId
          );
          return (
            <Card
              key={video.id}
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
                 <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-md">
                  {video.duration}
                </div>
              </div>
              <CardHeader>
                 <CardTitle>{video.title}</CardTitle>
                <CardDescription>By {video.speaker}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
