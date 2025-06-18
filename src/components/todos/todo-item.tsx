"use client";

import { useState, useRef, useEffect } from "react";
import type { TodoItemType } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Edit3, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  item: TodoItemType;
  onToggle: () => void;
  onDelete: () => void;
  onUpdateText: (newText: string) => void;
}

export function TodoItem({ item, onToggle, onDelete, onUpdateText }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(item.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);
  
  useEffect(() => {
    setEditText(item.text);
  }, [item.text]);

  const handleSave = () => {
    if (editText.trim()) {
      onUpdateText(editText.trim());
    } else {
      // Optionally delete if text is empty, or revert
      setEditText(item.text); // Revert to original text
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditText(item.text);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center gap-2 p-2 rounded-md hover:bg-secondary/50 transition-colors group">
      <Checkbox
        id={`todo-${item.id}`}
        checked={item.completed}
        onCheckedChange={onToggle}
        aria-labelledby={`todo-text-${item.id}`}
      />
      {isEditing ? (
        <Input
          ref={inputRef}
          id={`todo-edit-${item.id}`}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="flex-grow h-8 text-sm"
          aria-label="Edit to-do item text"
        />
      ) : (
        <span
          id={`todo-text-${item.id}`}
          className={cn(
            "flex-grow cursor-pointer text-sm",
            item.completed && "line-through text-muted-foreground"
          )}
          onClick={() => setIsEditing(true)}
        >
          {item.text}
        </span>
      )}
      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
        {isEditing ? (
          <>
            <Button variant="ghost" size="icon" onClick={handleSave} className="h-7 w-7" aria-label="Save item text">
              <Check className="h-4 w-4 text-green-500" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => {setEditText(item.text); setIsEditing(false);}} className="h-7 w-7" aria-label="Cancel editing item text">
              <X className="h-4 w-4 text-destructive" />
            </Button>
          </>
        ) : (
          <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)} className="h-7 w-7" aria-label="Edit item text">
            <Edit3 className="h-4 w-4 text-muted-foreground" />
          </Button>
        )}
        <Button variant="ghost" size="icon" onClick={onDelete} className="h-7 w-7" aria-label="Delete item">
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>
    </li>
  );
}
