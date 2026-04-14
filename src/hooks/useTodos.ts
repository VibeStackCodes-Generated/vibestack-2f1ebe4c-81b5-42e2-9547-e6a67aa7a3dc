import { useState, useEffect, useCallback } from 'react';

export type Priority = 'low' | 'medium' | 'high';
export type Category = 'personal' | 'work' | 'shopping' | 'health' | 'learning';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  dueDate: string | null;
  createdAt: string;
}

const STORAGE_KEY = 'taskflow-todos';

const defaultTodos: Todo[] = [
  {
    id: '1',
    text: 'Review quarterly sales report',
    completed: false,
    priority: 'high',
    category: 'work',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    text: 'Buy groceries for the week',
    completed: false,
    priority: 'medium',
    category: 'shopping',
    dueDate: new Date(Date.now() + 172800000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    text: 'Go for a 30-minute run',
    completed: true,
    priority: 'low',
    category: 'health',
    dueDate: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    text: 'Read chapter 5 of Design Patterns',
    completed: false,
    priority: 'low',
    category: 'learning',
    dueDate: new Date(Date.now() + 604800000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    text: 'Schedule dentist appointment',
    completed: false,
    priority: 'medium',
    category: 'personal',
    dueDate: new Date(Date.now() + 259200000).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

function loadTodos(): Todo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return defaultTodos;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text: string, priority: Priority, category: Category, dueDate: string | null) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted };
}
