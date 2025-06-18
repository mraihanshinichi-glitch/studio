
"use client";

import { PageWrapper } from "@/components/layout/page-wrapper";
import { TimerComponent } from "@/components/timer-stopwatch/timer-component";
// import { TimerIcon } from "lucide-react"; // Icon import available if needed for page content

export default function TimerPage() {
  return (
    <PageWrapper title="Timer">
      <TimerComponent />
    </PageWrapper>
  );
}
