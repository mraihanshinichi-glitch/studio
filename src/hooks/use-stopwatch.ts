"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import type { LapType } from '@/lib/types';

interface StopwatchState {
  elapsedTime: number;
  isRunning: boolean;
  laps: LapType[];
}

interface StopwatchActions {
  start: () => void;
  stop: () => void;
  reset: () => void;
  lap: () => void;
}

export function useStopwatch(): [StopwatchState, StopwatchActions] {
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<LapType[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const clearStopwatchInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);
  
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsedTime;
      intervalRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10); // Update every 10ms for smoother display
    } else {
      clearStopwatchInterval();
    }
    return clearStopwatchInterval;
  }, [isRunning, elapsedTime, clearStopwatchInterval]);


  const start = useCallback(() => {
    if (!isRunning) {
      setIsRunning(true);
    }
  }, [isRunning]);

  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setElapsedTime(0);
    setLaps([]);
  }, []);

  const lap = useCallback(() => {
    if (isRunning) {
      const newLap: LapType = { id: Date.now().toString(), time: elapsedTime };
      setLaps((prevLaps) => [newLap, ...prevLaps]);
    }
  }, [isRunning, elapsedTime]);

  return [
    { elapsedTime, isRunning, laps },
    { start, stop, reset, lap },
  ];
}
