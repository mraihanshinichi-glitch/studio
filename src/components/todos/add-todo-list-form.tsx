"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface AddTodoListFormProps {
  onAddList: (title: string) => void;
}

export function AddTodoListForm({ onAddList }: AddTodoListFormProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddList(title.trim());
      setTitle("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center">
      <Input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New list title..."
        className="flex-grow"
        aria-label="New list title"
      />
      <Button type="submit" size="icon" aria-label="Add new list">
        <Plus className="h-5 w-5" />
      </Button>
    </form>
  );
}
