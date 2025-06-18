"use client";

import { useState, useEffect, useRef } from "react";
import type { NoteType } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Edit3, Save, XCircle } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';

interface NoteCardProps {
  note: NoteType;
  onUpdateNote: (updatedNote: NoteType) => void;
  onDeleteNote: (noteId: string) => void;
}

export function NoteCard({ note, onUpdateNote, onDeleteNote }: NoteCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableTitle, setEditableTitle] = useState(note.title);
  const [editableContent, setEditableContent] = useState(note.content);

  const titleInputRef = useRef<HTMLInputElement>(null);
  const contentTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      // Focus the first editable field, e.g., title
      titleInputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    onUpdateNote({
      ...note,
      title: editableTitle.trim(),
      content: editableContent.trim(),
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditableTitle(note.title);
    setEditableContent(note.content);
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
      <CardContent className="p-4 flex-grow">
        {isEditing ? (
          <Textarea
            ref={contentTextareaRef}
            value={editableContent}
            onChange={(e) => setEditableContent(e.target.value)}
            placeholder="Write your note here..."
            className="h-full min-h-[150px] resize-none"
            aria-label="Edit note content"
          />
        ) : (
          <p className="text-sm whitespace-pre-wrap break-words text-muted-foreground">
            {note.content || "Empty note."}
          </p>
        )}
      </CardContent>
      <CardFooter className="p-4 border-t flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Last updated: {timeAgo}
        </p>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="default" size="sm" onClick={handleSave} aria-label="Save note">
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
