
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { defaultCategories, type Category } from "@/lib/types";

interface AddTodoListFormProps {
  onAddList: (title: string, category: Category) => void;
}

export function AddTodoListForm({ onAddList }: AddTodoListFormProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>(defaultCategories[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddList(title.trim(), category);
      setTitle("");
      setCategory(defaultCategories[0]); // Reset category
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="list-title">List Title</Label>
        <Input
          id="list-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New list title..."
          aria-label="New list title"
          required
        />
      </div>
      <div>
        <Label htmlFor="list-category">Category</Label>
        <Select value={category} onValueChange={(value) => setCategory(value as Category)} required>
          <SelectTrigger id="list-category" className="w-full">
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
      <Button type="submit" className="w-full" aria-label="Add new list">
        <Plus className="mr-2 h-5 w-5" /> Add List
      </Button>
    </form>
  );
}
