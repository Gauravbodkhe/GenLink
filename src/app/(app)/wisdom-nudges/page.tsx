'use client';

import { generateWisdomNudgeAction } from '@/app/actions/generate-wisdom-nudge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { BotMessageSquare, Download, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  seniorExperience: z
    .string()
    .min(20, {
      message: 'Please describe the experience in at least 20 characters.',
    })
    .max(500, {
      message: 'Please keep the description under 500 characters.',
    }),
  youthAspiration: z
    .string()
    .min(10, {
      message: 'Please describe the aspiration in at least 10 characters.',
    })
    .max(500, {
      message: 'Please keep the description under 500 characters.',
    }),
});

export default function WisdomNudgesPage() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      seniorExperience: '',
      youthAspiration: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAudioUrl(null);

    const result = await generateWisdomNudgeAction(values);

    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error Generating Wisdom',
        description: result.error,
      });
    } else if (result.data?.audioDataUri) {
      setAudioUrl(result.data.audioDataUri);
      toast({
        title: 'Wisdom Generated!',
        description: 'Your daily wisdom nudge is ready to be heard.',
      });
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <BotMessageSquare className="size-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Wisdom Nudges</CardTitle>
              <CardDescription>
                Create a 30-second audio tip from a senior&apos;s experience for
                a youth&apos;s aspiration.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="seniorExperience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senior&apos;s Life Experience</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I spent 40 years as a carpenter, learning that measuring twice is about patience, not just precision...'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe a key life lesson or experience.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="youthAspiration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Youth&apos;s Aspiration</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I want to start my own business but I'm afraid of failing...'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What goal or challenge is the youth facing?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {isLoading && (
                <div className="flex items-center justify-center p-8 bg-muted/50 rounded-lg">
                  <Loader2 className="size-8 animate-spin text-primary" />
                  <p className="ml-4 text-muted-foreground">
                    Generating wisdom...
                  </p>
                </div>
              )}

              {audioUrl && !isLoading && (
                <div className="space-y-4">
                  <h3 className="font-semibold">Your Wisdom Nudge</h3>
                  <audio controls src={audioUrl} className="w-full">
                    Your browser does not support the audio element.
                  </audio>
                  <Button variant="outline" asChild>
                    <a href={audioUrl} download="wisdom-nudge.wav">
                      <Download />
                      Download Audio
                    </a>
                  </Button>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Wisdom'
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
