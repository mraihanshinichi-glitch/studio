
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/icons/logo-icon";
import { ListChecks, FileText, BellRing, TimerIcon, WatchIcon, Settings, LogOut, ImageIcon } from "lucide-react";

const navItems = [
  { href: "/todos", label: "To-Do Lists", icon: ListChecks },
  { href: "/notes", label: "Notes", icon: FileText },
  { href: "/reminders", label: "Reminders", icon: BellRing },
  { href: "/timer", label: "Timer", icon: TimerIcon },
  { href: "/stopwatch", label: "Stopwatch", icon: WatchIcon },
  { href: "/images", label: "Images", icon: ImageIcon },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader className="hidden md:flex items-center p-4 border-b border-sidebar-border">
        <LogoIcon className="h-8 w-8 text-sidebar-primary" />
        <h1 className="ml-2 text-lg font-semibold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
          Memory Hub
        </h1>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
               <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label, className: "font-body" }}
                className="font-body"
                asChild
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 mt-auto border-t border-sidebar-border">
         <SidebarMenu>
            <SidebarMenuItem>
                 <SidebarMenuButton
                    asChild
                    isActive={pathname === "/settings"}
                    tooltip={{ children: "Settings", className: "font-body" }}
                    className="font-body"
                  >
                    <Link href="/settings">
                      <Settings />
                      <span>Settings</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
