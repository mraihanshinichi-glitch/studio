
"use client";

import { useState, useRef, useEffect } from "react";
import type { TodoListType, TodoItemType } from "@/lib/types";
import { TodoItem } from "./todo-item";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit3, Check, X } from "lucide-react";
import { Droppable, Draggable } from "@hello-pangea/dnd";

interface TodoListCardProps {
  list: TodoListType;
  onDeleteList: (listId: string) => void;
  onUpdateTitle: (listId: string, newTitle: string) => void;
  onAddItem: (listId: string, text: string) => void;
  onToggleItem: (listId: string, itemId: string) => void;
  onDeleteItem: (listId: string, itemId: string) => void;
  onUpdateItemText: (listId: string, itemId: string, newText: string) => void;
}

export function TodoListCard({
  list,
  onDeleteList,
  onUpdateTitle,
  onAddItem,
  onToggleItem,
  onDeleteItem,
  onUpdateItemText,
}: TodoListCardProps) {
  const [newItemText, setNewItemText] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editableTitle, setEditableTitle] = useState(list.title);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);
  
  useEffect(() => {
    setEditableTitle(list.title);
  }, [list.title]);


  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onAddItem(list.id, newItemText.trim());
      setNewItemText("");
    }
  };

  const handleTitleSave = () => {
    if (editableTitle.trim()) {
      onUpdateTitle(list.id, editableTitle.trim());
    } else {
      setEditableTitle(list.title); 
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      setEditableTitle(list.title);
      setIsEditingTitle(false);
    }
  };


  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-start justify-between p-4 border-b">
        <div className="flex-grow">
          {isEditingTitle ? (
            <div className="flex items-center gap-2 w-full">
              <Input
                ref={titleInputRef}
                value={editableTitle}
                onChange={(e) => setEditableTitle(e.target.value)}
                onKeyDown={handleTitleKeyDown}
                onBlur={handleTitleSave}
                className="text-lg font-semibold h-9"
                aria-label="Edit list title"
              />
              <Button size="icon" variant="ghost" onClick={handleTitleSave} aria-label="Save title" className="h-7 w-7">
                <Check className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => { setEditableTitle(list.title); setIsEditingTitle(false); }} aria-label="Cancel edit title" className="h-7 w-7">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <CardTitle className="text-lg font-semibold font-headline truncate cursor-pointer" onClick={() => setIsEditingTitle(true)}>
                {list.title}
              </CardTitle>
              <Badge variant="secondary" className="mt-1 text-xs">{list.category}</Badge>
            </>
          )}
        </div>
        {!isEditingTitle && (
          <div className="flex items-center flex-shrink-0 ml-2">
            <Button variant="ghost" size="icon" onClick={() => setIsEditingTitle(true)} aria-label="Edit list title" className="h-7 w-7">
              <Edit3 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onDeleteList(list.id)} className="text-destructive hover:text-destructive-foreground hover:bg-destructive h-7 w-7" aria-label="Delete list">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow overflow-hidden">
        <ScrollArea className="h-[200px] pr-3"> 
          {list.items.length === 0 ? (
             <p className="text-sm text-muted-foreground text-center py-4">No items in this list yet.</p>
          ) : (
            <Droppable droppableId={list.id} type="ITEM">
              {(provided) => (
                <ul
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="space-y-2"
                >
                  {list.items.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                       {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <TodoItem
                            item={item}
                            onToggle={() => onToggleItem(list.id, item.id)}
                            onDelete={() => onDeleteItem(list.id, item.id)}
                            onUpdateText={(newText) => onUpdateItemText(list.id, item.id, newText)}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </ul>
              )}
            </Droppable>
          )}
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleAddItem} className="flex gap-2 w-full">
          <Input
            type="text"
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            placeholder="Add a new item..."
            className="flex-grow"
            aria-label="New item text"
          />
          <Button type="submit" size="icon" aria-label="Add new item">
            <Plus className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
