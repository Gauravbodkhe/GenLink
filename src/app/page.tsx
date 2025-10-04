import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { ArrowRight, Newspaper } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import placeholderImages from '@/lib/placeholder-images.json';


const newsItems = [
  {
    id: 1,
    title: "Tech-Savvy Seniors: Breaking Stereotypes",
    description: "A new study shows a significant increase in technology adoption among people over 65.",
    imageId: "news-1",
    link: "#"
  },
  {
    id: 2,
    title: "The Rise of Intergenerational Housing",
    description: "More communities are being built to house both young families and seniors, fostering connection.",
    imageId: "news-2",
    link: "#"
  },
  {
    id: 3,
    title: "Gardening Together: A Bridge Between Ages",
    description: "Community gardens are becoming popular spots for different generations to connect and learn.",
    imageId: "news-3",
    link: "#"
  }
];

export default function Home() {
  const getImageUrl = (id: string) =>
    placeholderImages.placeholderImages.find((img) => img.id === id)?.imageUrl;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
        <AppLogo />
        <div className="flex-1" />
        <Button asChild variant="ghost">
          <Link href="/dashboard">Sign In</Link>
        </Button>
        <Button asChild>
          <Link href="/dashboard">Join Now</Link>
        </Button>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
            Where Age Becomes Humanity&apos;s
            <br />
            <span className="text-primary">Greatest Advantage</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Elders inspiring Youth. Youth inspiring Elders. A new generation of
            connection, contribution and collaboration, together.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href="/dashboard">
              Join Generations Connect <ArrowRight />
            </Link>
          </Button>
        </section>

        <section className="relative container mx-auto px-4 py-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-5xl h-px bg-border -translate-y-10"></div>
          </div>
          <div className="relative flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex flex-col items-center gap-4">
              <Image
                src="https://picsum.photos/seed/p1/100/100"
                alt="Member photo"
                data-ai-hint="older man"
                width={100}
                height={100}
                className="rounded-full ring-2 ring-border"
              />
            </div>

            <div className="flex flex-col items-center gap-4 text-center">
              <Image
                src="https://picsum.photos/seed/p2/100/100"
                alt="Member photo"
                data-ai-hint="young man"
                width={100}
                height={100}
                className="rounded-full ring-2 ring-border"
              />
              <div className="bg-accent text-accent-foreground rounded-full px-4 py-2 text-sm font-medium">
                Found a Role Model
              </div>
            </div>

            <div className="hidden md:flex flex-col items-center gap-4 text-center">
              <Image
                src="https://picsum.photos/seed/p0/400/400"
                alt="Central member photo"
                data-ai-hint="smiling person"
                width={400}
                height={400}
                className="rounded-full"
              />
            </div>

             <div className="flex flex-col items-center gap-4 text-center">
              <Image
                src="https://picsum.photos/seed/p3/100/100"
                alt="Member photo"
                data-ai-hint="young woman"
                width={100}
                height={100}
                className="rounded-full ring-2 ring-border"
              />
               <div className="bg-accent text-accent-foreground rounded-full px-4 py-2 text-sm font-medium">
                Now Believes in Herself
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Image
                src="https://picsum.photos/seed/p4/100/100"
                alt="Member photo"
                data-ai-hint="older woman"
                width={100}
                height={100}
                className="rounded-full ring-2 ring-border"
              />
            </div>
          </div>
        </section>

        <section className="bg-muted/50 py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Newspaper className="size-8 text-primary" />
              <h2 className="text-3xl font-bold text-center font-headline">Daily Live News</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {newsItems.map((item) => (
                <Link href={item.link} key={item.id}>
                  <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
                    <div className="relative h-48 w-full">
                       <Image src={getImageUrl(item.imageId) || `https://picsum.photos/seed/${item.imageId}/600/400`} alt={item.title} fill className="object-cover" />
                    </div>
                    <CardHeader>
                      <CardTitle>{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 text-center">
            <blockquote className="max-w-2xl mx-auto">
              <p className="text-xl italic">"I feel like I was chatting with my best friend, yet I was on a call with a wise person from a different generation and part of the world."</p>
              <footer className="mt-4 flex items-center justify-center gap-2">
                <Image src="https://picsum.photos/seed/p5/40/40" alt="Laura testimonial" data-ai-hint="woman smiling" width={40} height={40} className="rounded-full" />
                <div>
                  <p className="font-semibold">Laura, United States</p>
                  <p className="text-sm text-muted-foreground">Joined in 2024</p>
                </div>
              </footer>
            </blockquote>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto px-4 py-8 flex justify-between items-center">
          <AppLogo />
          <p className="text-sm text-muted-foreground">&copy; 2024 Generations Connect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
