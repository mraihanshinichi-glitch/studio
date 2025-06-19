
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { ListChecks, FileText, BellRing, TimerIcon, WatchIcon, Settings, ImageIcon } from "lucide-react";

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
      <SidebarContent className="px-2 pb-2 pt-10">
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
