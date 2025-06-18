
"use client";

import { PageWrapper } from "@/components/layout/page-wrapper";
import { StopwatchComponent } from "@/components/timer-stopwatch/stopwatch-component";
// import { WatchIcon } from "lucide-react"; // Icon import available if needed for page content

export default function StopwatchPage() {
  return (
    <PageWrapper title="Stopwatch">
      <StopwatchComponent />
    </PageWrapper>
  );
}
