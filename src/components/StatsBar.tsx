import { CheckCircle2, Circle, Clock, Flame } from 'lucide-react';
import type { Todo } from '@/hooks/useTodos';

interface StatsBarProps {
  todos: Todo[];
}

export function StatsBar({ todos }: StatsBarProps) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const pending = total - completed;
  const highPriority = todos.filter(t => !t.completed && t.priority === 'high').length;

  const stats = [
    { label: 'Total', value: total, icon: Circle, color: 'text-primary' },
    { label: 'Completed', value: completed, icon: CheckCircle2, color: 'text-emerald-500' },
    { label: 'Pending', value: pending, icon: Clock, color: 'text-amber-500' },
    { label: 'Urgent', value: highPriority, icon: Flame, color: 'text-red-500' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(stat => (
        <div key={stat.label} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-border/50">
          <div className={`p-2 rounded-lg bg-muted/60 ${stat.color}`}>
            <stat.icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xl font-semibold leading-none">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
