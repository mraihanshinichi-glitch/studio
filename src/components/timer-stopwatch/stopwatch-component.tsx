"use client";

import { useEffect, useState } from "react";
import { useStopwatch } from "@/hooks/use-stopwatch";
import { formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";
import type { LapType } from "@/lib/types";

export function StopwatchComponent() {
  const [stopwatchState, stopwatchActions] = useStopwatch();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Card className="w-full shadow-xl">
        <CardHeader>
          <CardTitle className="text-center font-headline text-2xl">Stopwatch</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-6 py-8">
          <div className="text-6xl font-mono font-bold text-primary animate-pulse">
            00:00.00
          </div>
        </CardContent>
        <CardFooter className="flex justify-center space-x-4 p-6">
          <Button variant="default" size="lg" disabled><Play className="mr-2 h-5 w-5" /> Start</Button>
          <Button variant="secondary" size="lg" disabled><RotateCcw className="mr-2 h-5 w-5" /> Reset</Button>
          <Button variant="outline" size="lg" disabled><Flag className="mr-2 h-5 w-5" /> Lap</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full shadow-xl">
      <CardHeader>
        <CardTitle className="text-center font-headline text-2xl">Stopwatch</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6 py-8">
        <div 
          className={`text-6xl font-mono font-bold text-primary transition-all duration-100 ${stopwatchState.isRunning ? 'animate-timer-pulse' : ''}`}
          aria-live="off"
          role="timer"
        >
          {formatTime(stopwatchState.elapsedTime)}
        </div>
        {stopwatchState.laps.length > 0 && (
          <ScrollArea className="h-40 w-full max-w-xs border rounded-md p-2 bg-muted/50">
            <ul className="space-y-1">
              {stopwatchState.laps.map((lap: LapType, index: number) => (
                <li key={lap.id} className="flex justify-between items-center text-sm p-1.5 rounded bg-background/70">
                  <span className="text-muted-foreground">Lap {stopwatchState.laps.length - index}</span>
                  <span className="font-mono">{formatTime(lap.time)}</span>
                </li>
              ))}
            </ul>
          </ScrollArea>
        )}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 p-6">
        {!stopwatchState.isRunning ? (
          <Button onClick={stopwatchActions.start} variant="default" size="lg" className="w-full sm:w-auto">
            <Play className="mr-2 h-5 w-5" /> Start
          </Button>
        ) : (
          <Button onClick={stopwatchActions.stop} variant="destructive" size="lg" className="w-full sm:w-auto">
            <Pause className="mr-2 h-5 w-5" /> Stop
          </Button>
        )}
        <Button onClick={stopwatchActions.reset} variant="secondary" size="lg" className="w-full sm:w-auto">
          <RotateCcw className="mr-2 h-5 w-5" /> Reset
        </Button>
        <Button onClick={stopwatchActions.lap} variant="outline" size="lg" disabled={!stopwatchState.isRunning && stopwatchState.elapsedTime === 0} className="w-full sm:w-auto">
          <Flag className="mr-2 h-5 w-5" /> Lap
        </Button>
      </CardFooter>
    </Card>
  );
}
