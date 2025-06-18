"use client";

import { useState, useEffect } from "react";
import { useTimer } from "@/hooks/use-timer";
import { formatTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Play, Pause, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function TimerComponent() {
  const [timerState, timerActions] = useTimer(0);
  const [inputHours, setInputHours] = useState("0");
  const [inputMinutes, setInputMinutes] = useState("5");
  const [inputSeconds, setInputSeconds] = useState("0");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSetTimer = () => {
    const hours = parseInt(inputHours, 10) || 0;
    const minutes = parseInt(inputMinutes, 10) || 0;
    const seconds = parseInt(inputSeconds, 10) || 0;
    const totalMilliseconds = (hours * 3600 + minutes * 60 + seconds) * 1000;
    timerActions.setInitialTime(totalMilliseconds);
    timerActions.reset(totalMilliseconds); // Also reset current time to new initial time
  };

  useEffect(() => {
    // Set initial timer value when component mounts based on default inputs
    handleSetTimer();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isClient]); // Only run once on client mount


  const progressValue = timerState.initialTime > 0 ? (timerState.currentTime / timerState.initialTime) * 100 : 0;

  if (!isClient) {
    return (
      <Card className="w-full shadow-xl">
        <CardHeader>
          <CardTitle className="text-center font-headline text-2xl">Timer</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-6 py-8">
            <div className="text-6xl font-mono font-bold text-primary animate-pulse">
                05:00
            </div>
            <div className="w-full h-4 bg-muted rounded-full"></div>
        </CardContent>
         <CardFooter className="flex justify-center space-x-4 p-6">
            <Button variant="outline" size="lg" disabled>Set Timer</Button>
            <Button variant="default" size="lg" disabled><Play className="mr-2 h-5 w-5" /> Start</Button>
            <Button variant="secondary" size="lg" disabled><RotateCcw className="mr-2 h-5 w-5" /> Reset</Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full shadow-xl">
      <CardHeader>
        <CardTitle className="text-center font-headline text-2xl">Timer</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6 py-8">
        <div 
          className={`text-6xl font-mono font-bold text-primary transition-all duration-300 ${timerState.isRunning ? 'animate-timer-pulse' : ''} ${timerState.isFinished ? 'opacity-50' : ''}`}
          aria-live="assertive"
          role="timer"
        >
          {formatTime(timerState.currentTime)}
        </div>
        <Progress value={progressValue} className="w-full h-4" aria-label={`Time remaining: ${progressValue.toFixed(0)}%`} />
        
        {!timerState.isRunning && !timerState.isFinished && timerState.currentTime === timerState.initialTime && (
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border rounded-lg bg-muted/50 w-full max-w-md">
            <div className="flex gap-2 items-center">
              <Input
                type="number"
                min="0" max="23"
                value={inputHours}
                onChange={(e) => setInputHours(e.target.value)}
                className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                aria-label="Hours"
              /> <span className="text-muted-foreground">:</span>
              <Input
                type="number"
                min="0" max="59"
                value={inputMinutes}
                onChange={(e) => setInputMinutes(e.target.value)}
                className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                aria-label="Minutes"
              /> <span className="text-muted-foreground">:</span>
              <Input
                type="number"
                min="0" max="59"
                value={inputSeconds}
                onChange={(e) => setInputSeconds(e.target.value)}
                className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                aria-label="Seconds"
              />
            </div>
            <Button onClick={handleSetTimer} variant="outline" className="w-full sm:w-auto">
              Set Timer
            </Button>
          </div>
        )}
        {timerState.isFinished && <p className="text-accent font-semibold text-lg">Time's up!</p>}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4 p-6">
        {!timerState.isRunning ? (
          <Button onClick={timerActions.start} variant="default" size="lg" disabled={timerState.currentTime === 0 || timerState.isFinished} className="w-full sm:w-auto">
            <Play className="mr-2 h-5 w-5" /> Start
          </Button>
        ) : (
          <Button onClick={timerActions.stop} variant="destructive" size="lg" className="w-full sm:w-auto">
            <Pause className="mr-2 h-5 w-5" /> Stop
          </Button>
        )}
        <Button onClick={() => timerActions.reset()} variant="secondary" size="lg" className="w-full sm:w-auto">
          <RotateCcw className="mr-2 h-5 w-5" /> Reset
        </Button>
      </CardFooter>
    </Card>
  );
}
