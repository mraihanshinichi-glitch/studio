"use client";

import { PageWrapper } from "@/components/layout/page-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TimerComponent } from "@/components/timer-stopwatch/timer-component";
import { StopwatchComponent } from "@/components/timer-stopwatch/stopwatch-component";
import { TimerIcon as TimerIconLucide, WatchIcon } from "lucide-react"; // Renamed to avoid conflict

export default function TimerStopwatchPage() {
  return (
    <PageWrapper title="Timer & Stopwatch">
      <Tabs defaultValue="timer" className="w-full max-w-2xl mx-auto">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="timer" className="py-3 text-base">
            <TimerIconLucide className="mr-2 h-5 w-5" /> Timer
          </TabsTrigger>
          <TabsTrigger value="stopwatch" className="py-3 text-base">
            <WatchIcon className="mr-2 h-5 w-5" /> Stopwatch
          </TabsTrigger>
        </TabsList>
        <TabsContent value="timer">
          <TimerComponent />
        </TabsContent>
        <TabsContent value="stopwatch">
          <StopwatchComponent />
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}
