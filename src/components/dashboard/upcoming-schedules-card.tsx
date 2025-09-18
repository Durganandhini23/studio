'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, PlusCircle } from 'lucide-react';
import Link from 'next/link';

const sampleSchedules: any[] = []

export default function UpcomingSchedulesCard() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Upcoming Schedules</CardTitle>
        <Clock className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="h-[120px] overflow-y-auto pr-2">
        <div className="space-y-4">
          {sampleSchedules.length > 0 ? (
            sampleSchedules.map((schedule) => (
              <div key={schedule.id} className="flex items-start gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Clock className="h-3 w-3" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{schedule.name}</p>
                  <p className="text-xs text-muted-foreground">{schedule.time}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/50 text-center">
                <Clock className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">No upcoming schedules.</p>
                 <Button asChild variant="link" size="sm">
                    <Link href="/dashboard/schedules">Create a new schedule</Link>
                </Button>
            </div>
          )}
        </div>
      </CardContent>
       <CardFooter>
        <Button asChild size="sm" className="w-full">
            <Link href="/dashboard/schedules">
                <PlusCircle className="mr-2 h-4 w-4" />
                Manage Schedules
            </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
