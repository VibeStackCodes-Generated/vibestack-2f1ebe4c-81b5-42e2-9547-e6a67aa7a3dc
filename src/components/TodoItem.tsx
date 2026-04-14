import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Calendar, Pencil, Check, X } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { categoryConfig, priorityConfig } from '@/lib/categories';
import { format, isPast, isToday } from 'date-fns';
import type { Todo } from '@/hooks/useTodos';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const catCfg = categoryConfig[todo.category];
  const priCfg = priorityConfig[todo.priority];

  const isOverdue = todo.dueDate && !todo.completed && isPast(new Date(todo.dueDate)) && !isToday(new Date(todo.dueDate));
  const isDueToday = todo.dueDate && isToday(new Date(todo.dueDate));

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, { text: editText.trim() });
    }
    setEditing(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      className={`group flex items-start gap-3 p-4 rounded-xl border bg-white transition-all hover:shadow-sm ${
        todo.completed ? 'opacity-60' : ''
      } ${isOverdue ? 'border-red-200 bg-red-50/30' : 'border-border/50'}`}
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="mt-0.5 h-5 w-5 rounded-full border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />

      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex gap-2">
            <Input
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSaveEdit(); if (e.key === 'Escape') setEditing(false); }}
              className="h-8 text-sm"
              autoFocus
            />
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={handleSaveEdit}>
              <Check className="w-4 h-4 text-green-600" />
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setEditing(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <p className={`text-sm leading-relaxed ${
            todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'
          }`}>
            {todo.text}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <Badge variant="secondary" className={`text-[11px] px-2 py-0 h-5 font-medium ${catCfg.bg} ${catCfg.color} border-0`}>
            {catCfg.label}
          </Badge>
          <Badge variant="secondary" className={`text-[11px] px-2 py-0 h-5 font-medium ${priCfg.bg} ${priCfg.color} border-0`}>
            <span className={`w-1.5 h-1.5 rounded-full ${priCfg.dot} mr-1`} />
            {priCfg.label}
          </Badge>
          {todo.dueDate && (
            <span className={`flex items-center gap-1 text-[11px] ${
              isOverdue ? 'text-red-600 font-medium' : isDueToday ? 'text-amber-600 font-medium' : 'text-muted-foreground'
            }`}>
              <Calendar className="w-3 h-3" />
              {isOverdue ? 'Overdue · ' : isDueToday ? 'Today · ' : ''}
              {format(new Date(todo.dueDate), 'MMM d')}
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!todo.completed && (
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
            onClick={() => { setEditText(todo.text); setEditing(true); }}
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(todo.id)}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}
