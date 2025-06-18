
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { TodoListType, NoteType, ReminderType } from "@/lib/types";
import { ListChecks, FileText, BellRing, ImageIcon, ArrowRight, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

const MAX_ITEMS_PER_SECTION = 3;

export default function HomePage() {
  const [todoLists, setTodoLists] = useState<TodoListType[]>([]);
  const [notes, setNotes] = useState<NoteType[]>([]);
  const [reminders, setReminders] = useState<ReminderType[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Load To-Do Lists
    const storedTodoLists = localStorage.getItem("todoLists");
    if (storedTodoLists) {
      setTodoLists(JSON.parse(storedTodoLists));
    }

    // Load Notes
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      const parsedNotes: NoteType[] = JSON.parse(storedNotes).map((note: NoteType) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
      // Sort notes by updatedAt descending to get the most recent ones
      setNotes(parsedNotes.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()));
    }

    // Load Reminders
    const storedReminders = localStorage.getItem("reminders");
    if (storedReminders) {
      const parsedReminders: ReminderType[] = JSON.parse(storedReminders).map((reminder: ReminderType) => ({
        ...reminder,
        dueDate: new Date(reminder.dueDate),
      }));
      // Filter for upcoming (not completed) and sort by dueDate ascending
      setReminders(
        parsedReminders
          .filter(r => !r.completed)
          .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
      );
    }
  }, []);

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (!isClient) {
    return (
      <PageWrapper title="Welcome to Memory Hub">
        <div className="flex justify-center items-center h-64">
          <p className="text-muted-foreground text-xl">Loading your dashboard...</p>
        </div>
      </PageWrapper>
    );
  }

  const displayedTodoLists = todoLists.slice(0, MAX_ITEMS_PER_SECTION);
  const displayedNotes = notes.slice(0, MAX_ITEMS_PER_SECTION);
  const displayedReminders = reminders.slice(0, MAX_ITEMS_PER_SECTION);

  return (
    <PageWrapper title="Welcome to Memory Hub" className="pb-16">
      <p className="text-lg text-muted-foreground mb-12">
        Here's a quick overview of your recent activity and upcoming items.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* To-Do Lists Section */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium font-headline flex items-center">
              <ListChecks className="mr-3 h-6 w-6 text-primary" />
              Recent To-Do Lists
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/todos">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {displayedTodoLists.length > 0 ? (
              <ul className="space-y-3">
                {displayedTodoLists.map(list => (
                  <li key={list.id} className="p-3 bg-muted/40 rounded-md hover:bg-muted/70 transition-colors">
                    <Link href="/todos" className="font-medium text-card-foreground hover:text-primary flex items-center justify-between">
                      {truncateText(list.title, 40)}
                      <span className="text-xs text-muted-foreground">{list.items.length} item(s)</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground py-4 text-center">No to-do lists yet. <Link href="/todos" className="text-primary hover:underline">Create one!</Link></p>
            )}
          </CardContent>
        </Card>

        {/* Notes Section */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium font-headline flex items-center">
              <FileText className="mr-3 h-6 w-6 text-primary" />
              Recent Notes
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/notes">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {displayedNotes.length > 0 ? (
              <ul className="space-y-3">
                {displayedNotes.map(note => (
                  <li key={note.id} className="p-3 bg-muted/40 rounded-md hover:bg-muted/70 transition-colors">
                    <Link href="/notes" className="block group">
                      <h4 className="font-medium text-card-foreground group-hover:text-primary truncate">{note.title || "Untitled Note"}</h4>
                      <p className="text-xs text-muted-foreground truncate">{truncateText(note.content, 60) || "Empty note"}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground py-4 text-center">No notes yet. <Link href="/notes" className="text-primary hover:underline">Jot down some thoughts!</Link></p>
            )}
          </CardContent>
        </Card>

        {/* Reminders Section */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium font-headline flex items-center">
              <BellRing className="mr-3 h-6 w-6 text-primary" />
              Upcoming Reminders
            </CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/reminders">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            {displayedReminders.length > 0 ? (
              <ul className="space-y-3">
                {displayedReminders.map(reminder => (
                  <li key={reminder.id} className="p-3 bg-muted/40 rounded-md hover:bg-muted/70 transition-colors">
                     <Link href="/reminders" className="block group">
                      <h4 className="font-medium text-card-foreground group-hover:text-primary truncate">{truncateText(reminder.title, 40)}</h4>
                      <p className="text-xs text-muted-foreground">Due: {format(reminder.dueDate, "PPp")}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground py-4 text-center">No upcoming reminders. <Link href="/reminders" className="text-primary hover:underline">Set one so you don't forget!</Link></p>
            )}
          </CardContent>
        </Card>

        {/* Images Section */}
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium font-headline flex items-center">
              <ImageIcon className="mr-3 h-6 w-6 text-primary" />
              Image Hub
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center text-center">
            <Image
              src="https://placehold.co/300x200.png"
              alt="Image Hub Placeholder"
              width={300}
              height={200}
              className="rounded-md mb-4 object-cover"
              data-ai-hint="abstract creative"
            />
            <CardDescription className="mb-4">
              Upload your photos or create simple drawings. Keep your visual memories organized.
            </CardDescription>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/images">Go to Images <ExternalLink className="ml-2 h-4 w-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
