"use client";

import { useState } from "react";
import type { ReminderType } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Edit3 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CalendarIcon, ClockIcon, Save, XCircle } from "lucide-react";


interface ReminderCardProps {
  reminder: ReminderType;
  onToggleReminder: (reminderId: string) => void;
  onDeleteReminder: (reminderId: string) => void;
  onUpdateReminder: (updatedReminder: ReminderType) => void;
}

export function ReminderCard({ reminder, onToggleReminder, onDeleteReminder, onUpdateReminder }: ReminderCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editableTitle, setEditableTitle] = useState(reminder.title);
  const [editableDescription, setEditableDescription] = useState(reminder.description || "");
  const [editableDueDate, setEditableDueDate] = useState<Date | undefined>(new Date(reminder.dueDate));
  const [editableTime, setEditableTime] = useState(format(new Date(reminder.dueDate), "HH:mm"));

  const handleSave = () => {
    if (editableTitle.trim() && editableDueDate) {
      const [hours, minutes] = editableTime.split(':').map(Number);
      const finalDueDate = new Date(editableDueDate);
      finalDueDate.setHours(hours, minutes, 0, 0);

      onUpdateReminder({
        ...reminder,
        title: editableTitle.trim(),
        description: editableDescription.trim() || undefined,
        dueDate: finalDueDate,
      });
      setIsEditing(false);
    }
  };
  
  const handleCancel = () => {
    setEditableTitle(reminder.title);
    setEditableDescription(reminder.description || "");
    setEditableDueDate(new Date(reminder.dueDate));
    setEditableTime(format(new Date(reminder.dueDate), "HH:mm"));
    setIsEditing(false);
  };

  const isPastDue = !reminder.completed && new Date(reminder.dueDate) < new Date();

  if (isEditing) {
    return (
      <Card className={cn(
        "shadow-lg transition-all duration-300",
        reminder.completed ? "bg-card/60" : "bg-card",
        isPastDue && "border-destructive ring-2 ring-destructive/50"
      )}>
        <CardHeader className="p-4 border-b">
          <Label htmlFor={`edit-title-${reminder.id}`}>Title</Label>
          <Input 
            id={`edit-title-${reminder.id}`}
            value={editableTitle} 
            onChange={(e) => setEditableTitle(e.target.value)}
            className="text-lg font-semibold font-headline" 
          />
        </CardHeader>
        <CardContent className="p-4 space-y-3">
          <div>
            <Label htmlFor={`edit-desc-${reminder.id}`}>Description</Label>
            <Textarea 
              id={`edit-desc-${reminder.id}`}
              value={editableDescription} 
              onChange={(e) => setEditableDescription(e.target.value)} 
              placeholder="Description"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor={`edit-date-${reminder.id}`}>Due Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id={`edit-date-${reminder.id}`}
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !editableDueDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {editableDueDate ? format(editableDueDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={editableDueDate}
                    onSelect={setEditableDueDate}
                    initialFocus
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Label htmlFor={`edit-time-${reminder.id}`}>Time</Label>
               <div className="relative">
                 <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id={`edit-time-${reminder.id}`}
                  type="time"
                  value={editableTime}
                  onChange={(e) => setEditableTime(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 border-t flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={handleCancel}>
            <XCircle className="mr-2 h-4 w-4" /> Cancel
          </Button>
          <Button variant="default" size="sm" onClick={handleSave}>
             <Save className="mr-2 h-4 w-4" /> Save
          </Button>
        </CardFooter>
      </Card>
    )
  }


  return (
    <Card className={cn(
        "shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full",
        reminder.completed ? "bg-card/60 opacity-70" : "bg-card",
        isPastDue && "border-destructive ring-1 ring-destructive/30"
      )}>
      <CardHeader className="p-4 border-b flex flex-row items-start gap-3">
        <Checkbox
          id={`reminder-${reminder.id}`}
          checked={reminder.completed}
          onCheckedChange={() => onToggleReminder(reminder.id)}
          className="mt-1.5 flex-shrink-0"
          aria-labelledby={`reminder-title-${reminder.id}`}
        />
        <div className="flex-grow">
          <CardTitle 
            id={`reminder-title-${reminder.id}`}
            className={cn(
              "text-lg font-semibold font-headline",
              reminder.completed && "line-through text-muted-foreground"
            )}
          >
            {reminder.title}
          </CardTitle>
          <CardDescription className={cn(reminder.completed && "line-through text-muted-foreground")}>
            Due: {format(new Date(reminder.dueDate), "PPp")}
            {isPastDue && <span className="ml-2 text-destructive font-medium">(Past Due)</span>}
          </CardDescription>
        </div>
      </CardHeader>
      {reminder.description && (
        <CardContent className="p-4 flex-grow">
          <p className={cn("text-sm text-muted-foreground", reminder.completed && "line-through")}>
            {reminder.description}
          </p>
        </CardContent>
      )}
      <CardFooter className="p-4 border-t mt-auto flex justify-end gap-2">
        {!reminder.completed && (
          <Button variant="outline" size="icon" onClick={() => setIsEditing(true)} aria-label="Edit reminder">
            <Edit3 className="h-4 w-4" />
          </Button>
        )}
        <Button variant="destructive" size="icon" onClick={() => onDeleteReminder(reminder.id)} aria-label="Delete reminder">
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
