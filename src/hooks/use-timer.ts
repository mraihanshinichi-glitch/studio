"use client";

import { useState, useEffect, useCallback, useRef } from 'react';

interface TimerState {
  initialTime: number;
  currentTime: number;
  isRunning: boolean;
  isFinished: boolean;
}

interface TimerActions {
  start: () => void;
  stop: () => void;
  reset: (newTime?: number) => void;
  setInitialTime: (time: number) => void;
}

export function useTimer(defaultInitialTime: number = 0): [TimerState, TimerActions] {
  const [initialTime, setInitialTimeState] = useState<number>(defaultInitialTime);
  const [currentTime, setCurrentTime] = useState<number>(defaultInitialTime);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (isRunning && currentTime > 0) {
      setIsFinished(false);
      intervalRef.current = setInterval(() => {
        setCurrentTime((prevTime) => {
          if (prevTime <= 1000) { // check if prevTime is 1 second or less
            clearTimerInterval();
            setIsRunning(false);
            setIsFinished(true);
            return 0;
          }
          return prevTime - 1000;
        });
      }, 1000);
    } else if (currentTime === 0 && isRunning) {
        setIsRunning(false);
        setIsFinished(true);
        clearTimerInterval();
    }
    
    return clearTimerInterval;
  }, [isRunning, currentTime, clearTimerInterval]);

  const start = useCallback(() => {
    if (currentTime > 0 && !isRunning) {
      setIsRunning(true);
      setIsFinished(false);
    }
  }, [currentTime, isRunning]);

  const stop = useCallback(() => {
    setIsRunning(false);
    clearTimerInterval();
  }, [clearTimerInterval]);

  const reset = useCallback((newTime?: number) => {
    stop();
    const resetTime = typeof newTime === 'number' ? newTime : initialTime;
    setCurrentTime(resetTime);
    setIsFinished(false);
  }, [stop, initialTime]);

  const setInitialTime = useCallback((time: number) => {
    setInitialTimeState(time);
    if (!isRunning) { // Only update currentTime if timer isn't running
      setCurrentTime(time);
    }
    setIsFinished(false);
  }, [isRunning]);

  return [
    { initialTime, currentTime, isRunning, isFinished },
    { start, stop, reset, setInitialTime },
  ];
}
