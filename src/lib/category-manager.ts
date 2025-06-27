
import { INITIAL_DEFAULT_CATEGORIES, PROTECTED_CATEGORIES, type Category } from './types';

const CATEGORIES_STORAGE_KEY = 'allUserCategories';

// This function will now be the single source of truth for categories.
// It initializes from defaults if no categories are in storage yet.
export function getCategories(): Category[] {
  if (typeof window === 'undefined') {
    return [...INITIAL_DEFAULT_CATEGORIES]; // Return defaults for server-side rendering
  }
  const stored = localStorage.getItem(CATEGORIES_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  } else {
    // First time use, initialize storage with default categories
    const defaults = [...INITIAL_DEFAULT_CATEGORIES];
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(defaults));
    return defaults;
  }
}

function saveCategories(categories: Category[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
}

export function addCategory(newCategory: Category): { success: boolean; message: string } {
  if (!newCategory || newCategory.trim() === '') {
    return { success: false, message: 'Category name cannot be empty.' };
  }
  const trimmedCategory = newCategory.trim();
  const currentCategories = getCategories();
  if (currentCategories.some(cat => cat.toLowerCase() === trimmedCategory.toLowerCase())) {
    return { success: false, message: `Category "${trimmedCategory}" already exists.` };
  }

  const updatedCategories = [...currentCategories, trimmedCategory];
  saveCategories(updatedCategories);
  return { success: true, message: `Category "${trimmedCategory}" added successfully.` };
}

export function deleteCategory(categoryToDelete: Category): { success: boolean; message: string } {
  const lowercasedProtected = PROTECTED_CATEGORIES.map(c => c.toLowerCase());
  if (lowercasedProtected.includes(categoryToDelete.toLowerCase())) {
    return { success: false, message: `Category "${categoryToDelete}" is protected and cannot be deleted.` };
  }

  let currentCategories = getCategories();
  const initialLength = currentCategories.length;
  
  const updatedCategories = currentCategories.filter(cat => cat.toLowerCase() !== categoryToDelete.toLowerCase());

  if (updatedCategories.length < initialLength) {
    saveCategories(updatedCategories);
    return { success: true, message: `Category "${categoryToDelete}" deleted.` };
  }
  
  return { success: false, message: `Category "${categoryToDelete}" not found.` };
}
