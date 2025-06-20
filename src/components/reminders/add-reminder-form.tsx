
"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, ClockIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";
import { getAllAvailableCategories } from "@/lib/category-manager";

interface AddReminderFormProps {
  onAddReminder: (title: string, description: string | undefined, dueDate: Date, category: Category) => void;
}

export function AddReminderForm({ onAddReminder }: AddReminderFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState("09:00"); 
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
    if (title.trim() && dueDate && selectedCategory) {
      const [hours, minutes] = time.split(':').map(Number);
      const finalDueDate = new Date(dueDate);
      finalDueDate.setHours(hours, minutes, 0, 0);

      onAddReminder(title.trim(), description.trim() || undefined, finalDueDate, selectedCategory);
      setTitle("");
      setDescription("");
      setDueDate(new Date());
      setTime("09:00");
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
          <CardTitle className="font-headline">Create a New Reminder</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="reminder-title" className="mb-1 block">Title *</Label>
            <Input
              id="reminder-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Reminder title..."
              aria-label="Reminder title"
              required
            />
          </div>
          <div>
            <Label htmlFor="reminder-description" className="mb-1 block">Description (Optional)</Label>
            <Textarea
              id="reminder-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details..."
              rows={3}
              aria-label="Reminder description"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="reminder-date" className="mb-1 block">Due Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="reminder-date"
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dueDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dueDate}
                    onSelect={setDueDate}
                    initialFocus
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} 
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <Label htmlFor="reminder-time" className="mb-1 block">Time *</Label>
              <div className="relative">
                 <ClockIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="reminder-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10"
                  aria-label="Reminder time"
                  required
                />
              </div>
            </div>
          </div>
          <div>
            <Label htmlFor="reminder-category" className="mb-1 block">Category *</Label>
            <Select 
              value={selectedCategory} 
              onValueChange={(value) => setSelectedCategory(value as Category)} 
              required
            >
              <SelectTrigger id="reminder-category" className="w-full" disabled={availableCategories.length === 0}>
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
            Add Reminder
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
