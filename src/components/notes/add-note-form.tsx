
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { defaultCategories, type Category } from "@/lib/types";

interface AddNoteFormProps {
  onAddNote: (title: string, content: string, category: Category) => void;
}

export function AddNoteForm({ onAddNote }: AddNoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Category>(defaultCategories[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() || content.trim()) { 
      onAddNote(title.trim(), content.trim(), category);
      setTitle("");
      setContent("");
      setCategory(defaultCategories[0]);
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
          <div>
            <Label htmlFor="note-category" className="mb-1 block">Category</Label>
            <Select value={category} onValueChange={(value) => setCategory(value as Category)} required>
              <SelectTrigger id="note-category" className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {defaultCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
