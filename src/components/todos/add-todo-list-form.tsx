
"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Category } from "@/lib/types";
import { getAllAvailableCategories } from "@/lib/category-manager";

interface AddTodoListFormProps {
  onAddList: (title: string, category: Category) => void;
}

export function AddTodoListForm({ onAddList }: AddTodoListFormProps) {
  const [title, setTitle] = useState("");
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>("");

  useEffect(() => {
    const allCategories = getAllAvailableCategories();
    setAvailableCategories(allCategories);
    if (allCategories.length > 0) {
      // Default to "Personal" if available, otherwise the first category
      const personalCat = allCategories.find(cat => cat.toLowerCase() === "personal");
      setSelectedCategory(personalCat || allCategories[0]);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && selectedCategory) {
      onAddList(title.trim(), selectedCategory);
      setTitle("");
      // Reset category to default after adding
      if (availableCategories.length > 0) {
        const personalCat = availableCategories.find(cat => cat.toLowerCase() === "personal");
        setSelectedCategory(personalCat || availableCategories[0]);
      }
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
        <Select 
          value={selectedCategory} 
          onValueChange={(value) => setSelectedCategory(value as Category)} 
          required
        >
          <SelectTrigger id="list-category" className="w-full">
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
      <Button type="submit" className="w-full" aria-label="Add new list" disabled={!selectedCategory}>
        <Plus className="mr-2 h-5 w-5" /> Add List
      </Button>
    </form>
  );
}
