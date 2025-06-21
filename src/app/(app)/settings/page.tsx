
"use client";

import * as React from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getAllAvailableCategories, addCustomCategory, deleteCustomCategory, getCustomCategories } from "@/lib/category-manager";
import { type Category, PROTECTED_CATEGORIES } from "@/lib/types";
import { Trash2, PlusCircle } from "lucide-react";

export default function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [customCategories, setCustomCategories] = React.useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = React.useState("");
  const { toast } = useToast();

  React.useEffect(() => {
    // Set dark mode based on initial class on html element
    setDarkMode(document.documentElement.classList.contains('dark'));
    refreshCategories();
  }, []);

  const refreshCategories = () => {
    setCategories(getAllAvailableCategories());
    setCustomCategories(getCustomCategories());
  }

  const handleAddCategory = () => {
    const result = addCustomCategory(newCategoryName);
    if (result.success) {
      refreshCategories();
      setNewCategoryName("");
      toast({ title: "Success", description: result.message });
    } else {
      toast({ variant: "destructive", title: "Error", description: result.message });
    }
  };

  const handleDeleteCategory = (categoryToDelete: Category) => {
    const result = deleteCustomCategory(categoryToDelete);
    if (result.success) {
      // Update state directly for a reliable re-render
      setCategories(prev => prev.filter(c => c.toLowerCase() !== categoryToDelete.toLowerCase()));
      setCustomCategories(prev => prev.filter(c => c.toLowerCase() !== categoryToDelete.toLowerCase()));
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
              {categories.length > 0 ? categories.map((category) => {
                const isProtected = PROTECTED_CATEGORIES.map(c => c.toLowerCase()).includes(category.toLowerCase());
                const isCustom = customCategories.map(c => c.toLowerCase()).includes(category.toLowerCase());
                const isDeletable = isCustom && !isProtected;
                
                return (
                  <div key={category} className="flex items-center justify-between p-3 border rounded-md bg-muted/30">
                    <span>{category}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteCategory(category)}
                      disabled={!isDeletable}
                      aria-label={`Delete category ${category}`}
                      className="text-destructive hover:text-destructive-foreground hover:bg-destructive/90 disabled:text-muted-foreground/50 disabled:hover:bg-transparent"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )
              }) : <p className="text-muted-foreground text-sm text-center">No categories defined yet.</p>}
            </div>
          </CardContent>
           <CardFooter>
             <p className="text-xs text-muted-foreground">
                Only custom, non-protected categories can be deleted.
             </p>
           </CardFooter>
        </Card>
      </div>
    </PageWrapper>
  );
}
