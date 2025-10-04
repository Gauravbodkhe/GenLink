import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookText,
  Bot,
  BotMessageSquare,
  Gamepad2,
  MessageSquare,
  School,
  Share2,
  Users,
  Video,
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'AI Assistant',
    description: 'Chat with an AI to help you get started.',
    icon: Bot,
    href: '/chatbot',
    color: 'text-teal-500',
  },
  {
    title: 'Wisdom Nudges',
    description: 'Get daily AI-powered wisdom from seniors.',
    icon: BotMessageSquare,
    href: '/wisdom-nudges',
    color: 'text-purple-500',
  },
  {
    title: 'Browse Articles',
    description: 'Read stories and articles from all generations.',
    icon: BookText,
    href: '/articles',
    color: 'text-blue-500',
  },
  {
    title: 'Connect & Chat',
    description: 'Message your matches and build connections.',
    icon: MessageSquare,
    href: '/messaging',
    color: 'text-green-500',
  },
  {
    title: 'Schedule Meetups',
    description: 'Arrange virtual or in-person meetings.',
    icon: Users,
    href: '/schedule',
    color: 'text-red-500',
  },
  {
    title: 'Learn New Skills',
    description: 'Explore tutorials and share your knowledge.',
    icon: School,
    href: '/tutorials',
    color: 'text-yellow-500',
  },
  {
    title: 'Collaborate on Projects',
    description: 'Work together on exciting new projects.',
    icon: Share2,
    href: '/projects',
    color: 'text-indigo-500',
  },
  {
    title: 'Recorded Videos',
    description: 'Watch recorded sessions and content.',
    icon: Video,
    href: '/recorded-videos',
    color: 'text-orange-500',
  },
  {
    title: 'Games Corner',
    description: 'Play games and have fun together.',
    icon: Gamepad2,
    href: '/games',
    color: 'text-pink-500',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome to Generations Connect
        </h1>
        <p className="text-muted-foreground">
          Your space to share, learn, and grow together.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href}>
            <Card className="h-full hover:bg-muted/50 transition-colors duration-200 hover:shadow-md">
              <CardHeader className="flex flex-row items-center gap-4">
                <feature.icon className={`size-8 ${feature.color}`} />
                <div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
