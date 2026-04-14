import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ListChecks, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTodos } from '@/hooks/useTodos';
import { AddTodoForm } from '@/components/AddTodoForm';
import { TodoItem } from '@/components/TodoItem';
import { StatsBar } from '@/components/StatsBar';
import { FilterBar, type FilterStatus } from '@/components/FilterBar';
import type { Category } from '@/hooks/useTodos';
import { toast } from 'sonner';

export default function Index() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');

  const filteredTodos = useMemo(() => {
    return todos.filter(t => {
      if (statusFilter === 'active' && t.completed) return false;
      if (statusFilter === 'completed' && !t.completed) return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      return true;
    });
  }, [todos, statusFilter, categoryFilter]);

  const completedCount = todos.filter(t => t.completed).length;

  const handleAdd = (text: string, priority: any, category: any, dueDate: string | null) => {
    addTodo(text, priority, category, dueDate);
    toast.success('Task added!');
  };

  const handleDelete = (id: string) => {
    deleteTodo(id);
    toast('Task deleted', { icon: '🗑️' });
  };

  const handleClearCompleted = () => {
    clearCompleted();
    toast.success(`Cleared ${completedCount} completed tasks`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/80 via-background to-violet-50/50">
      {/* Header */}
      <header className="border-b border-border/40 bg-white/70 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary text-white">
              <ListChecks className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">TaskFlow</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">Stay organized, stay ahead</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {completedCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground hover:text-destructive"
                onClick={handleClearCompleted}
              >
                <Trash2 className="w-3.5 h-3.5 mr-1" />
                Clear done ({completedCount})
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <StatsBar todos={todos} />

        <AddTodoForm onAdd={handleAdd} />

        <FilterBar
          status={statusFilter}
          onStatusChange={setStatusFilter}
          category={categoryFilter}
          onCategoryChange={setCategoryFilter}
        />

        {/* Todo List */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={handleDelete}
                onEdit={editTodo}
              />
            ))}
          </AnimatePresence>

          {filteredTodos.length === 0 && (
            <div className="text-center py-16">
              <Sparkles className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No tasks here</p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                {statusFilter === 'completed'
                  ? "You haven't completed any tasks yet"
                  : statusFilter === 'active'
                  ? 'All caught up! Great job 🎉'
                  : 'Add your first task above to get started'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
