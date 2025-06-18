"use client";

import Link from "next/link";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/icons/logo-icon";
import { PanelLeft } from "lucide-react";

export function AppHeader() {
  const { isMobile } = useSidebar();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        {isMobile && <SidebarTrigger className="mr-2" />}
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <LogoIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline sm:inline-block">
            Memory Hub
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {/* Placeholder for potential future actions like theme toggle or user profile */}
        </div>
      </div>
    </header>
  );
}
