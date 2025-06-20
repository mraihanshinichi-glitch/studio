
"use client";

import React, { useState, useEffect } from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { AddReminderForm } from "@/components/reminders/add-reminder-form";
import { ReminderCard } from "@/components/reminders/reminder-card";
import type { ReminderType, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { getAllAvailableCategories } from "@/lib/category-manager";

export default function RemindersPage() {
  const [reminders, setReminders] = useState<ReminderType[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);

  useEffect(() => {
    setIsClient(true);
    const allCats = getAllAvailableCategories();
    setAvailableCategories(allCats);

    const storedReminders = localStorage.getItem("reminders");
    if (storedReminders) {
      const parsedReminders: ReminderType[] = JSON.parse(storedReminders);
      setReminders(parsedReminders.map((reminder: ReminderType) => ({
        ...reminder,
        dueDate: new Date(reminder.dueDate),
        category: reminder.category && allCats.includes(reminder.category) 
                    ? reminder.category 
                    : (allCats.find(c => c.toLowerCase() === "personal") || allCats[0] || "Other"),
      })));
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("reminders", JSON.stringify(reminders));
    }
  }, [reminders, isClient]);

  const addReminder = (title: string, description: string | undefined, dueDate: Date, category: Category) => {
    const newReminder: ReminderType = {
      id: Date.now().toString(),
      title,
      description,
      dueDate,
      category,
      completed: false,
    };
    setReminders((prevReminders) => [newReminder, ...prevReminders].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));
    setShowAddForm(false);
  };

  const toggleReminder = (reminderId: string) => {
    setReminders((prevReminders) =>
      prevReminders.map((reminder) =>
        reminder.id === reminderId ? { ...reminder, completed: !reminder.completed } : reminder
      )
    );
  };

  const deleteReminder = (reminderId: string) => {
    setReminders((prevReminders) =>
      prevReminders.filter((reminder) => reminder.id !== reminderId)
    );
  };
  
  const updateReminder = (updatedReminder: ReminderType) => {
    setReminders(prevReminders => 
      prevReminders.map(r => r.id === updatedReminder.id ? updatedReminder : r)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    );
  };

  if (!isClient) {
    return (
      <PageWrapper title="Reminders">
        <div className="flex justify-center items-center h-64">
          <p className="text-muted-foreground">Loading Reminders...</p>
        </div>
      </PageWrapper>
    );
  }
  
  const upcomingReminders = reminders.filter(r => !r.completed);
  const completedReminders = reminders.filter(r => r.completed);


  return (
    <PageWrapper title="Reminders">
      <div className="mb-6 flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)} variant="default">
          <PlusCircle className="mr-2 h-5 w-5" />
          {showAddForm ? "Cancel" : "Add New Reminder"}
        </Button>
      </div>

      {showAddForm && (
        <div className="mb-8 p-4 border rounded-lg shadow-sm bg-card">
          <AddReminderForm onAddReminder={addReminder} />
        </div>
      )}
      
      {upcomingReminders.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold font-headline mb-4">Upcoming</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onToggleReminder={toggleReminder}
                onDeleteReminder={deleteReminder}
                onUpdateReminder={updateReminder}
              />
            ))}
          </div>
        </section>
      )}


      {completedReminders.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold font-headline mb-4">Completed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-70">
            {completedReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onToggleReminder={toggleReminder}
                onDeleteReminder={deleteReminder}
                onUpdateReminder={updateReminder}
              />
            ))}
          </div>
        </section>
      )}

      {reminders.length === 0 && !showAddForm && (
        <div className="text-center py-10">
          <p className="text-muted-foreground text-lg">No reminders set. Add one so you don't forget!</p>
        </div>
      )}
    </PageWrapper>
  );
}
