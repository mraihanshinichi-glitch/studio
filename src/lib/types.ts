
export const defaultCategories = [
  "Personal",
  "Work",
  "Shopping",
  "Ideas",
  "Health",
  "Finance",
  "Travel",
  "Learning",
  "Home",
  "Urgent",
  "Other",
] as const;

export type Category = typeof defaultCategories[number];

export interface TodoItemType {
  id: string;
  text: string;
  completed: boolean;
}

export interface TodoListType {
  id: string;
  title: string;
  items: TodoItemType[];
  category: Category;
}

export interface NoteType {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  category: Category;
}

export interface ReminderType {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  completed: boolean;
  category: Category;
}

export interface LapType {
  id: string;
  time: number;
}
