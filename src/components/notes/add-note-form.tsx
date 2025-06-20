
"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Category } from "@/lib/types";
import { getAllAvailableCategories } from "@/lib/category-manager";

interface AddNoteFormProps {
  onAddNote: (title: string, content: string, category: Category) => void;
}

export function AddNoteForm({ onAddNote }: AddNoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>("");

  useEffect(() => {
    const allCategories = getAllAvailableCategories();
    setAvailableCategories(allCategories);
    if (allCategories.length > 0) {
      const personalCat = allCategories.find(cat => cat.toLowerCase() === "personal");
      setSelectedCategory(personalCat || allCategories[0]);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((title.trim() || content.trim()) && selectedCategory) { 
      onAddNote(title.trim(), content.trim(), selectedCategory);
      setTitle("");
      setContent("");
      if (availableCategories.length > 0) {
        const personalCat = availableCategories.find(cat => cat.toLowerCase() === "personal");
        setSelectedCategory(personalCat || availableCategories[0]);
      }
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
            <Select 
              value={selectedCategory} 
              onValueChange={(value) => setSelectedCategory(value as Category)} 
              required
            >
              <SelectTrigger id="note-category" className="w-full" disabled={availableCategories.length === 0}>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" variant="default" disabled={!selectedCategory}>
            Add Note
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
