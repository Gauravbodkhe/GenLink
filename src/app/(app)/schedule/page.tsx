'use client';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';

const events = {
  '2024-07-20': [
    {
      time: '10:00 AM',
      title: 'Knitting Lesson with Eleanor',
      type: 'Virtual',
    },
    { time: '3:00 PM', title: 'Tech Help with Ben', type: 'In-Person' },
  ],
  '2024-07-25': [
    {
      time: '1:00 PM',
      title: 'Project Brainstorm with Ben',
      type: 'Virtual',
    },
  ],
};

type Events = typeof events;

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const selectedDay = date?.toISOString().split('T')[0];
  const selectedDayEvents = selectedDay
    ? events[selectedDay as keyof Events]
    : [];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Schedule
        </h1>
        <p className="text-muted-foreground">
          Manage your upcoming meetings and plan new ones.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
                modifiers={{
                  hasEvent: Object.keys(events).map((d) => new Date(d)),
                }}
                modifiersStyles={{
                  hasEvent: {
                    fontWeight: 'bold',
                    textDecoration: 'underline',
                    textDecorationColor: 'hsl(var(--primary))',
                  },
                }}
              />
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>
                Events for {date ? date.toLocaleDateString() : 'Today'}
              </CardTitle>
              <CardDescription>
                You have {selectedDayEvents?.length || 0} events scheduled.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedDayEvents && selectedDayEvents.length > 0 ? (
                selectedDayEvents.map((event, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <div className="font-semibold">{event.time.split(' ')[0]}</div>
                      <div className="text-xs text-muted-foreground">{event.time.split(' ')[1]}</div>
                    </div>
                    <div className="flex-1 p-3 bg-muted/50 rounded-lg">
                      <p className="font-semibold">{event.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {event.type}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No events for this day.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg md:h-12 md:w-auto md:bottom-8 md:right-8 md:rounded-md">
            <PlusCircle className="size-6 md:mr-2" />
            <span className="hidden md:inline">New Meeting</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Schedule a New Meeting</DialogTitle>
            <DialogDescription>
              Fill in the details to plan your next connection.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input id="title" defaultValue="Knitting lesson" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="with" className="text-right">
                With
              </Label>
               <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a person" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eleanor">Eleanor Vance</SelectItem>
                    <SelectItem value="ben">Ben Carter</SelectItem>
                  </SelectContent>
                </Select>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                Date
              </Label>
              <Input id="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="time" className="text-right">
                Time
              </Label>
              <Input id="time" type="time" defaultValue="14:00" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Schedule Meeting</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
