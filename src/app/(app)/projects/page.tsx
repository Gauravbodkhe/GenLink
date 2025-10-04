import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Mic } from 'lucide-react';

const stories = [
  {
    title: 'My Journey Through the 60s',
    author: 'Arthur Pendelton',
    length: '15:32',
  },
  { title: 'A Baker\'s Tale', author: 'Eleanor Vance', length: '22:01' },
];

function FamilyTreeNode({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-background border-2 border-primary rounded-full w-24 h-24 flex items-center justify-center text-center p-2 shadow-lg">
        {name}
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Collaboration Projects
        </h1>
        <p className="text-muted-foreground">
          Work together to build, create, and share.
        </p>
      </div>

      <Tabs defaultValue="family-tree" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="family-tree">Family Tree</TabsTrigger>
          <TabsTrigger value="storytelling">Storytelling</TabsTrigger>
        </TabsList>

        <TabsContent value="family-tree">
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>The Carter Family Tree</CardTitle>
            </CardHeader>
            <CardContent className="relative overflow-x-auto p-8">
              <div className="flex flex-col items-center gap-8">
                {/* Level 1 */}
                <FamilyTreeNode name="Grandpa & Grandma Carter" level={1} />
                {/* Connectors */}
                <div className="h-8 w-px bg-muted-foreground"></div>
                {/* Level 2 */}
                <div className="flex gap-16 relative">
                  <div className="absolute top-[-2rem] left-1/2 -translate-x-1/2 h-px w-full bg-muted-foreground"></div>
                  <div className="absolute top-[-2rem] left-0 h-4 w-px bg-muted-foreground"></div>
                   <div className="absolute top-[-2rem] right-0 h-4 w-px bg-muted-foreground"></div>
                  <FamilyTreeNode name="John Carter (Son)" level={2} />
                  <FamilyTreeNode name="Sarah Miller (Daughter)" level={2} />
                </div>
                 <div className="h-8 w-px bg-muted-foreground self-start ml-[calc(25%-0.5rem)]"></div>
                 {/* Level 3 */}
                 <div className="self-start ml-[calc(25%-3rem)]">
                    <FamilyTreeNode name="Ben Carter (Grandson)" level={3} />
                 </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="storytelling">
          <Card className="mt-4">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Shared Stories</CardTitle>
              <Button>
                <PlusCircle />
                Record New Story
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stories.map((story) => (
                  <div
                    key={story.title}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <Mic className="text-primary" />
                      <div>
                        <p className="font-semibold">{story.title}</p>
                        <p className="text-sm text-muted-foreground">
                          by {story.author}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {story.length}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
