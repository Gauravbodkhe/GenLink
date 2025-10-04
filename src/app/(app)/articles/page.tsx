import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import placeholderImages from '@/lib/placeholder-images.json';

const seniorArticles = [
  {
    id: 1,
    title: 'Gardening for Health: Tips for a Blooming Garden',
    description:
      'Discover the physical and mental benefits of gardening, with easy-to-follow tips for seniors.',
    tags: ['Health', 'Hobby', 'Outdoors'],
    imageId: 'article-senior-1',
  },
  {
    id: 2,
    title: 'Preserving Your Legacy: A Guide to Scrapbooking',
    description:
      'Learn how to organize your photos and memories into beautiful scrapbooks for future generations.',
    tags: ['Family', 'Memories', 'Crafts'],
    imageId: 'article-senior-2',
  },
];

const youthArticles = [
  {
    id: 1,
    title: 'From Idea to App: A Beginner’s Guide to Coding',
    description:
      'Unlock your potential and learn the basics of programming to bring your digital ideas to life.',
    tags: ['Tech', 'Career', 'Learning'],
    imageId: 'article-youth-1',
  },
  {
    id: 2,
    title: 'The Power of Community: Getting Involved in Volunteering',
    description:
      'Find out how you can make a difference in your local community and develop valuable life skills.',
    tags: ['Community', 'Volunteering', 'Growth'],
    imageId: 'article-youth-2',
  },
];

function ArticleCard({ article }: { article: (typeof seniorArticles)[0] }) {
  const image = placeholderImages.placeholderImages.find(
    (img) => img.id === article.imageId
  );
  return (
    <Card className="overflow-hidden">
      {image && (
        <div className="relative h-48 w-full">
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            fill
            className="object-cover"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{article.title}</CardTitle>
        <CardDescription>{article.description}</CardDescription>
      </CardHeader>
      <CardFooter>
        <div className="flex gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}

export default function ArticlesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Articles & Stories
        </h1>
        <p className="text-muted-foreground">
          Explore topics and stories from different perspectives.
        </p>
      </div>

      <Tabs defaultValue="seniors" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="seniors">For Seniors</TabsTrigger>
          <TabsTrigger value="youth">For Youth</TabsTrigger>
        </TabsList>
        <TabsContent value="seniors">
          <div className="grid gap-6 mt-4 md:grid-cols-2 lg:grid-cols-3">
            {seniorArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="youth">
          <div className="grid gap-6 mt-4 md:grid-cols-2 lg:grid-cols-3">
            {youthArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
