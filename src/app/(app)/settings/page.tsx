
"use client";

import * as React from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getAllAvailableCategories, addCustomCategory, deleteCustomCategory } from "@/lib/category-manager";
import { type Category, PROTECTED_CATEGORIES, INITIAL_DEFAULT_CATEGORIES } from "@/lib/types";
import { Trash2, PlusCircle } from "lucide-react";

export default function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false); // In a real app, this would sync with theme
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = React.useState("");
  const { toast } = useToast();

  React.useEffect(() => {
    setCategories(getAllAvailableCategories());
  }, []);

  const handleAddCategory = () => {
    const result = addCustomCategory(newCategoryName);
    if (result.success) {
      setCategories(getAllAvailableCategories());
      setNewCategoryName("");
      toast({ title: "Success", description: result.message });
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
    }
  };

  const handleDeleteCategory = (category: Category) => {
    const result = deleteCustomCategory(category);
    if (result.success) {
      setCategories(getAllAvailableCategories());
      toast({ title: "Success", description: result.message });
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
    }
  };

  return (
    <PageWrapper title="Settings">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Application Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <Label htmlFor="notifications" className="text-base">
                Enable Notifications
              </Label>
              <Switch
                id="notifications"
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                aria-label="Toggle notifications"
              />
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <Label htmlFor="dark-mode" className="text-base">
                Dark Mode
              </Label>
              <Switch
                id="dark-mode"
                checked={darkMode}
                onCheckedChange={(checked) => {
                  setDarkMode(checked);
                  document.documentElement.classList.toggle('dark', checked);
                }}
                aria-label="Toggle dark mode"
              />
            </div>
            <div className="p-4 border rounded-lg opacity-50 cursor-not-allowed">
              <p className="text-muted-foreground">More settings coming soon...</p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Manage Categories</CardTitle>
            <CardDescription>Add or remove categories for your items.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-2">
              <Input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New category name"
                aria-label="New category name"
              />
              <Button onClick={handleAddCategory} aria-label="Add new category">
                <PlusCircle className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {categories.length > 0 ? categories.map((category) => (
                <div key={category} className="flex items-center justify-between p-3 border rounded-md bg-muted/30">
                  <span>{category}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCategory(category)}
                    disabled={PROTECTED_CATEGORIES.map(c=>c.toLowerCase()).includes(category.toLowerCase()) || (INITIAL_DEFAULT_CATEGORIES.map(c=>c.toLowerCase()).includes(category.toLowerCase()) && !getCustomCategories().map(c=>c.toLowerCase()).includes(category.toLowerCase()))}
                    aria-label={`Delete category ${category}`}
                    className="text-destructive hover:text-destructive-foreground hover:bg-destructive/90 disabled:text-muted-foreground/50 disabled:hover:bg-transparent"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )) : <p className="text-muted-foreground text-sm text-center">No categories defined yet.</p>}
            </div>
          </CardContent>
           <CardFooter>
             <p className="text-xs text-muted-foreground">
                Protected and default categories cannot be deleted unless they are also custom.
             </p>
           </CardFooter>
        </Card>
      </div>
    </PageWrapper>
  );
}

// Helper function to get custom categories (already defined in category-manager but useful here for the disabled logic)
// This specific helper is for enabling/disabling delete button correctly.
function getCustomCategories(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const stored = localStorage.getItem('customCategories');
  return stored ? JSON.parse(stored) : [];
}
