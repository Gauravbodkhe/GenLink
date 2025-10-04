import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

const conversations = [
  {
    name: 'Eleanor Vance',
    lastMessage: 'Of course! I can teach you how to knit. It is a wonderful skill to have.',
    avatarId: 'user-avatar-1',
    time: '2:45 PM',
    unread: 2,
  },
  {
    name: 'Ben Carter',
    lastMessage: 'That sounds like a great idea for a project!',
    avatarId: 'user-avatar-2',
    time: '1:30 PM',
    unread: 0,
  },
];

const messages = [
  {
    sender: 'Eleanor Vance',
    text: 'Hello there! I saw you were interested in learning how to knit.',
    isMe: false,
  },
  {
    sender: 'You',
    text: 'Hi Eleanor! Yes, I would love to learn. My grandmother used to knit and I always admired it.',
    isMe: true,
  },
  {
    sender: 'Eleanor Vance',
    text: 'Of course! I can teach you how to knit. It is a wonderful skill to have.',
    isMe: false,
  },
];

export default function MessagingPage() {
  const getAvatarUrl = (id: string) =>
    placeholderImages.placeholderImages.find((img) => img.id === id)?.imageUrl;

  return (
    <div className="h-[calc(100vh-10rem)] md:h-[calc(100vh-7rem)] flex flex-col">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-4">
        Messages
      </h1>
      <Card className="flex-1 grid md:grid-cols-3 lg:grid-cols-4 h-full">
        <div className="md:border-r flex flex-col">
          <CardHeader>
            <Input placeholder="Search conversations..." />
          </CardHeader>
          <ScrollArea className="flex-1">
            <div className="flex flex-col">
              {conversations.map((convo) => (
                <div
                  key={convo.name}
                  className={cn(
                    'flex items-center gap-4 p-4 border-b cursor-pointer hover:bg-muted/50',
                    convo.unread > 0 && 'bg-primary/10'
                  )}
                >
                  <Avatar>
                    <AvatarImage src={getAvatarUrl(convo.avatarId)} />
                    <AvatarFallback>
                      {convo.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <p className="font-semibold truncate">{convo.name}</p>
                      <p className="text-xs text-muted-foreground">{convo.time}</p>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {convo.lastMessage}
                    </p>
                  </div>
                  {convo.unread > 0 && (
                    <div className="bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {convo.unread}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
        <div className="md:col-span-2 lg:col-span-3 flex flex-col h-full">
          <CardHeader className="border-b">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={getAvatarUrl('user-avatar-1')} />
                <AvatarFallback>EV</AvatarFallback>
              </Avatar>
              <h2 className="text-lg font-semibold">Eleanor Vance</h2>
            </div>
          </CardHeader>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-end gap-2',
                    msg.isMe ? 'justify-end' : 'justify-start'
                  )}
                >
                  {!msg.isMe && (
                     <Avatar className="h-8 w-8">
                       <AvatarImage src={getAvatarUrl('user-avatar-1')} />
                       <AvatarFallback>EV</AvatarFallback>
                     </Avatar>
                  )}
                  <div
                    className={cn(
                      'rounded-lg p-3 max-w-xs lg:max-w-md',
                      msg.isMe
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <CardFooter className="border-t pt-4">
            <div className="relative w-full">
              <Input placeholder="Type a message..." className="pr-12" />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </div>
          </CardFooter>
        </div>
      </Card>
    </div>
  );
}
