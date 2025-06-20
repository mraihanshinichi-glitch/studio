
"use client";

import React, { useState, useEffect } from "react";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { AddTodoListForm } from "@/components/todos/add-todo-list-form";
import { TodoListCard } from "@/components/todos/todo-list-card";
import type { TodoListType, TodoItemType, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { getAllAvailableCategories } from "@/lib/category-manager";


export default function TodosPage() {
  const [todoLists, setTodoLists] = useState<TodoListType[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [availableCategories, setAvailableCategories] = useState<Category[]>([]);

  useEffect(() => {
    setIsClient(true);
    const allCats = getAllAvailableCategories();
    setAvailableCategories(allCats);

    const storedLists = localStorage.getItem("todoLists");
    if (storedLists) {
      const parsedLists: TodoListType[] = JSON.parse(storedLists);
      setTodoLists(parsedLists.map(list => ({
        ...list,
        category: list.category && allCats.includes(list.category) 
                    ? list.category 
                    : (allCats.find(c => c.toLowerCase() === "personal") || allCats[0] || "Other"),
      })));
    }
  }, []);

  useEffect(() => {
    if(isClient) {
      localStorage.setItem("todoLists", JSON.stringify(todoLists));
    }
  }, [todoLists, isClient]);

  const addTodoList = (title: string, category: Category) => {
    const newList: TodoListType = {
      id: Date.now().toString(),
      title,
      category,
      items: [],
    };
    setTodoLists((prevLists) => [...prevLists, newList]);
    setShowAddForm(false);
  };

  const deleteTodoList = (listId: string) => {
    setTodoLists((prevLists) => prevLists.filter((list) => list.id !== listId));
  };

  const updateTodoList = (updatedList: TodoListType) => {
    setTodoLists((prevLists) =>
      prevLists.map((list) =>
        list.id === updatedList.id ? updatedList : list
      )
    );
  };


  const addTodoItem = (listId: string, text: string) => {
    const newItem: TodoItemType = { id: Date.now().toString(), text, completed: false };
    setTodoLists((prevLists) =>
      prevLists.map((list) =>
        list.id === listId ? { ...list, items: [...list.items, newItem] } : list
      )
    );
  };

  const toggleTodoItem = (listId: string, itemId: string) => {
    setTodoLists((prevLists) =>
      prevLists.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : list
      )
    );
  };

  const deleteTodoItem = (listId: string, itemId: string) => {
    setTodoLists((prevLists) =>
      prevLists.map((list) =>
        list.id === listId
          ? { ...list, items: list.items.filter((item) => item.id !== itemId) }
          : list
      )
    );
  };

  const updateTodoItemText = (listId: string, itemId: string, newText: string) => {
    setTodoLists((prevLists) =>
      prevLists.map((list) =>
        list.id === listId
          ? {
              ...list,
              items: list.items.map((item) =>
                item.id === itemId ? { ...item, text: newText } : item
              ),
            }
          : list
      )
    );
  };
  
  const onDragEnd = (result: DropResult) => {
    const { source, destination, type } = result;

    if (!destination) return;

    if (type === "LIST") {
      const reorderedLists = Array.from(todoLists);
      const [removed] = reorderedLists.splice(source.index, 1);
      reorderedLists.splice(destination.index, 0, removed);
      setTodoLists(reorderedLists);
    } else if (type === "ITEM") {
      const sourceListIndex = todoLists.findIndex(list => list.id === source.droppableId);
      const destListIndex = todoLists.findIndex(list => list.id === destination.droppableId);

      if (sourceListIndex === -1 || destListIndex === -1) return;

      const newTodoLists = [...todoLists];
      const sourceList = { ...newTodoLists[sourceListIndex] };
      sourceList.items = [...sourceList.items]; 

      if (source.droppableId === destination.droppableId) { 
        const [removed] = sourceList.items.splice(source.index, 1);
        sourceList.items.splice(destination.index, 0, removed);
        newTodoLists[sourceListIndex] = sourceList;
      } else { 
        const destList = { ...newTodoLists[destListIndex] };
        destList.items = [...destList.items]; 
        const [removed] = sourceList.items.splice(source.index, 1);
        destList.items.splice(destination.index, 0, removed);
        newTodoLists[sourceListIndex] = sourceList;
        newTodoLists[destListIndex] = destList;
      }
      setTodoLists(newTodoLists);
    }
  };


  if (!isClient) {
    return (
      <PageWrapper title="To-Do Lists">
        <div className="flex justify-center items-center h-64">
          <p className="text-muted-foreground">Loading To-Do Lists...</p>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="To-Do Lists">
      <div className="mb-6 flex justify-end">
        <Button onClick={() => setShowAddForm(!showAddForm)} variant="default">
          <PlusCircle className="mr-2 h-5 w-5" />
          {showAddForm ? "Cancel" : "Add New List"}
        </Button>
      </div>

      {showAddForm && (
        <div className="mb-8 p-4 border rounded-lg shadow-sm bg-card">
          <AddTodoListForm onAddList={addTodoList} />
        </div>
      )}
      
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="all-lists" direction="horizontal" type="LIST">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {todoLists.map((list, index) => (
                 <Draggable key={list.id} draggableId={list.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <TodoListCard
                        list={list}
                        onDeleteList={deleteTodoList}
                        onUpdateList={updateTodoList}
                        onAddItem={addTodoItem}
                        onToggleItem={toggleTodoItem}
                        onDeleteItem={deleteTodoItem}
                        onUpdateItemText={updateTodoItemText}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>


      {todoLists.length === 0 && !showAddForm && (
        <div className="text-center py-10">
          <p className="text-muted-foreground text-lg">No to-do lists yet. Add one to get started!</p>
        </div>
      )}
    </PageWrapper>
  );
}
