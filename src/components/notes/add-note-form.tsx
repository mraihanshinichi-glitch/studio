"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

interface AddNoteFormProps {
  onAddNote: (title: string, content: string) => void;
}

export function AddNoteForm({ onAddNote }: AddNoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() || content.trim()) { // Allow saving if either title or content exists
      onAddNote(title.trim(), content.trim());
      setTitle("");
      setContent("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Card className="shadow-none border-0">
        <CardHeader>
          <CardTitle className="font-headline">Create a New Note</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="note-title" className="mb-1 block">Title</Label>
            <Input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Note title..."
              aria-label="Note title"
            />
          </div>
          <div>
            <Label htmlFor="note-content" className="mb-1 block">Content</Label>
            <Textarea
              id="note-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note here..."
              rows={5}
              aria-label="Note content"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" variant="default">
            Add Note
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
