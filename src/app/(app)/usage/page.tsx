import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Clock, Award } from "lucide-react";

const usageData = [
  { activity: 'Articles Read', time: '5h 30m' },
  { activity: 'Tutorials Watched', time: '8h 15m' },
  { activity: 'Projects Collaborated', time: '12h 45m' },
  { activity: 'Mentoring Sessions', time: '4h 00m' },
];

const totalMinutes = usageData.reduce((acc, item) => {
  const parts = item.time.split(' ');
  const hours = parseInt(parts[0].replace('h', ''));
  const minutes = parseInt(parts[1].replace('m', ''));
  return acc + (hours * 60) + minutes;
}, 0);

const totalHours = totalMinutes / 60;
const goalHours = 30;
const progressPercentage = (totalHours / goalHours) * 100;

export default function UsagePage() {
  return (
    <div className="flex flex-col gap-8">
       <div>
        <div className="flex items-center gap-4">
           <Clock className="size-8 text-primary" />
           <h1 className="text-3xl font-bold tracking-tight font-headline">
             Usage &amp; Activity
           </h1>
        </div>
        <p className="text-muted-foreground mt-2">
          Track your time spent and progress towards your 30-hour certificate.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Time Spent Breakdown</CardTitle>
            <CardDescription>
              Here is how you have been spending your time on the platform.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usageData.map((item) => (
                  <TableRow key={item.activity}>
                    <TableCell className="font-medium">{item.activity}</TableCell>
                    <TableCell className="text-right">{item.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Certificate Progress</CardTitle>
            <CardDescription>
              You are on your way to earning your 30-hour certificate of contribution!
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 items-center text-center">
            <div className="relative size-40">
               <svg className="size-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-muted" strokeWidth="2"></circle>
                <g className="origin-center -rotate-90 transform">
                  <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-primary" strokeWidth="2" strokeDasharray={`${progressPercentage}, 100`}></circle>
                </g>
              </svg>
              <div className="absolute top-1/2 start-1/2 transform -translate-y-1/2 -translate-x-1/2">
                <span className="text-center text-2xl font-bold text-gray-800 dark:text-white">{Math.floor(totalHours)}h</span>
              </div>
            </div>
            <p className="text-lg font-semibold">{totalHours.toFixed(2)} / {goalHours} hours completed</p>
            <Progress value={progressPercentage} className="w-full" />
             <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="size-5" />
                <span>Keep it up! Your contributions are valuable.</span>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
