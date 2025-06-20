
"use client";

import React, { useState, useEffect } from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { AddNoteForm } from "@/components/notes/add-note-form";
import { NoteCard } from "@/components/notes/note-card";
import type { NoteType, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { getAllAvailableCategories } from "@/lib/category-manager";

export default function NotesPage() {
  const [notes, setNotes] = useState<NoteType[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);

  useEffect(() => {
    setIsClient(true);
    const allCats = getAllAvailableCategories();
    setAvailableCategories(allCats);

    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      const parsedNotes: NoteType[] = JSON.parse(storedNotes);
      setNotes(parsedNotes.map((note: NoteType) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
        category: note.category && allCats.includes(note.category) 
                    ? note.category 
                    : (allCats.find(c => c.toLowerCase() === "personal") || allCats[0] || "Other"),
      })));
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes, isClient]);

  const addNote = (title: string, content: string, category: Category) => {
    const newNote: NoteType = {
      id: Date.now().toString(),
      title,
      content,
      category,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]); 
    setShowAddForm(false);
  };

  const updateNote = (updatedNote: NoteType) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id ? { ...updatedNote, updatedAt: new Date() } : note
      )
    );
  };

  const deleteNote = (noteId: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  };

  if (!isClient) {
    return (
      <PageWrapper title="Notes">
        <div className="flex justify-center items-center h-64">
          <p className="text-muted-foreground">Loading Notes...</p>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="Notes">
      <div className="mb-6 flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)} variant="default">
          <PlusCircle className="mr-2 h-5 w-5" />
          {showAddForm ? "Cancel" : "Add New Note"}
        </Button>
      </div>

      {showAddForm && (
        <div className="mb-8 p-4 border rounded-lg shadow-sm bg-card">
          <AddNoteForm onAddNote={addNote} />
        </div>
      )}

      {notes.length === 0 && !showAddForm && (
        <div className="text-center py-10">
          <p className="text-muted-foreground text-lg">No notes yet. Create one to jot down your thoughts!</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onUpdateNote={updateNote}
            onDeleteNote={deleteNote}
          />
        ))}
      </div>
    </PageWrapper>
  );
}
