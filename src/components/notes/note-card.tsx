
"use client";

import React, { useState, useEffect, useRef } from "react";
import type { NoteType, Category } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Edit3, Save, XCircle } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { getAllAvailableCategories } from "@/lib/category-manager";

interface NoteCardProps {
  note: NoteType;
  onUpdateNote: (updatedNote: NoteType) => void;
  onDeleteNote: (noteId: string) => void;
}

export function NoteCard({ note, onUpdateNote, onDeleteNote }: NoteCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableTitle, setEditableTitle] = useState(note.title);
  const [editableContent, setEditableContent] = useState(note.content);
  const [editableCategory, setEditableCategory] = useState<Category>(note.category);
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const allCategories = getAllAvailableCategories();
    setAvailableCategories(allCategories);
    // Ensure the note's current category is valid, or default if not
    if (!allCategories.includes(note.category) && allCategories.length > 0) {
      setEditableCategory(allCategories[0]); // Or some other default logic
    } else if (!allCategories.includes(note.category) && allCategories.length === 0) {
       setEditableCategory("Other"); // Fallback if no categories exist
    } else {
      setEditableCategory(note.category);
    }
  }, [note.category]);


  useEffect(() => {
    if (isEditing) {
      titleInputRef.current?.focus();
    }
  }, [isEditing]);

  useEffect(() => { 
    setEditableTitle(note.title);
    setEditableContent(note.content);
    setEditableCategory(note.category);
  }, [note]);

  const handleSave = () => {
    if (!editableCategory) { // Ensure a category is selected
      // Potentially show a toast or validation message
      return;
    }
    onUpdateNote({
      ...note,
      title: editableTitle.trim(),
      content: editableContent.trim(),
      category: editableCategory,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditableTitle(note.title);
    setEditableContent(note.content);
    setEditableCategory(note.category);
    setIsEditing(false);
  };
  
  const timeAgo = formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true });

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-4 border-b">
        {isEditing ? (
          <Input
            ref={titleInputRef}
            value={editableTitle}
            onChange={(e) => setEditableTitle(e.target.value)}
            placeholder="Note title"
            className="text-lg font-semibold font-headline h-9"
            aria-label="Edit note title"
          />
        ) : (
          <CardTitle className="text-lg font-semibold font-headline truncate">
            {note.title || "Untitled Note"}
          </CardTitle>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow space-y-3">
        {isEditing ? (
          <>
            <Textarea
              value={editableContent}
              onChange={(e) => setEditableContent(e.target.value)}
              placeholder="Write your note here..."
              className="h-full min-h-[120px] resize-none"
              aria-label="Edit note content"
            />
            <div>
              <Label htmlFor={`note-category-edit-${note.id}`} className="mb-1 block text-sm">Category</Label>
              <Select 
                value={editableCategory} 
                onValueChange={(value) => setEditableCategory(value as Category)} 
                required
              >
                <SelectTrigger id={`note-category-edit-${note.id}`} className="w-full" disabled={availableCategories.length === 0}>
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
          </>
        ) : (
          <>
            <p className="text-sm whitespace-pre-wrap break-words text-muted-foreground flex-grow">
              {note.content || "Empty note."}
            </p>
            <Badge variant="outline" className="text-xs">{note.category || "Uncategorized"}</Badge>
          </>
        )}
      </CardContent>
      <CardFooter className="p-4 border-t flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Updated: {timeAgo}
        </p>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="default" size="sm" onClick={handleSave} aria-label="Save note" disabled={!editableCategory}>
                <Save className="mr-2 h-4 w-4" /> Save
              </Button>
              <Button variant="ghost" size="sm" onClick={handleCancel} aria-label="Cancel editing">
                <XCircle className="mr-2 h-4 w-4" /> Cancel
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} aria-label="Edit note">
              <Edit3 className="mr-2 h-4 w-4" /> Edit
            </Button>
          )}
          <Button
            variant="destructive"
            size="icon"
            onClick={() => onDeleteNote(note.id)}
            aria-label="Delete note"
            className={isEditing ? "hidden" : ""}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
