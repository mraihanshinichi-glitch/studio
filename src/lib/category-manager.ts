
import { INITIAL_DEFAULT_CATEGORIES, PROTECTED_CATEGORIES, type Category } from './types';

const CUSTOM_CATEGORIES_STORAGE_KEY = 'customCategories';

export function getCustomCategories(): Category[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const stored = localStorage.getItem(CUSTOM_CATEGORIES_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveCustomCategories(categories: Category[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  localStorage.setItem(CUSTOM_CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
}

export function getAllAvailableCategories(): Category[] {
  const customCategories = getCustomCategories();
  const all = Array.from(new Set([...INITIAL_DEFAULT_CATEGORIES, ...customCategories]));
  return all.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
}

export function addCustomCategory(newCategory: Category): { success: boolean; message: string } {
  if (!newCategory || newCategory.trim() === '') {
    return { success: false, message: 'Category name cannot be empty.' };
  }
  const trimmedCategory = newCategory.trim();
  const currentCategories = getAllAvailableCategories();
  if (currentCategories.some(cat => cat.toLowerCase() === trimmedCategory.toLowerCase())) {
    return { success: false, message: `Category "${trimmedCategory}" already exists.` };
  }

  const customCategories = getCustomCategories();
  customCategories.push(trimmedCategory);
  saveCustomCategories(customCategories);
  return { success: true, message: `Category "${trimmedCategory}" added successfully.` };
}

export function deleteCustomCategory(categoryToDelete: Category): { success: boolean; message: string } {
  if (PROTECTED_CATEGORIES.map(c => c.toLowerCase()).includes(categoryToDelete.toLowerCase())) {
    return { success: false, message: `Category "${categoryToDelete}" is protected and cannot be deleted.` };
  }
  
  const initialDefaultCategoriesLower = INITIAL_DEFAULT_CATEGORIES.map(c => c.toLowerCase());
  if (initialDefaultCategoriesLower.includes(categoryToDelete.toLowerCase())) {
     return { success: false, message: `Default category "${categoryToDelete}" cannot be deleted.` };
  }

  let customCategories = getCustomCategories();
  const initialLength = customCategories.length;
  customCategories = customCategories.filter(cat => cat.toLowerCase() !== categoryToDelete.toLowerCase());

  if (customCategories.length < initialLength) {
    saveCustomCategories(customCategories);
    return { success: true, message: `Category "${categoryToDelete}" deleted.` };
  }
  return { success: false, message: `Category "${categoryToDelete}" not found among custom categories.` };
}
