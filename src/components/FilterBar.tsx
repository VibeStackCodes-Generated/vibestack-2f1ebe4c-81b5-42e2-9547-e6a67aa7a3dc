import { Button } from '@/components/ui/button';
import { categoryConfig } from '@/lib/categories';
import type { Category } from '@/hooks/useTodos';

export type FilterStatus = 'all' | 'active' | 'completed';

interface FilterBarProps {
  status: FilterStatus;
  onStatusChange: (s: FilterStatus) => void;
  category: Category | 'all';
  onCategoryChange: (c: Category | 'all') => void;
}

export function FilterBar({ status, onStatusChange, category, onCategoryChange }: FilterBarProps) {
  const statuses: { value: FilterStatus; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Done' },
  ];

  const categories: { value: Category | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    ...Object.entries(categoryConfig).map(([key, cfg]) => ({ value: key as Category, label: cfg.label })),
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
      <div className="flex gap-1 bg-muted/50 p-1 rounded-lg">
        {statuses.map(s => (
          <Button
            key={s.value}
            variant={status === s.value ? 'default' : 'ghost'}
            size="sm"
            className={`h-8 text-xs font-medium ${
              status === s.value ? '' : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => onStatusChange(s.value)}
          >
            {s.label}
          </Button>
        ))}
      </div>

      <div className="flex gap-1 flex-wrap">
        {categories.map(c => (
          <Button
            key={c.value}
            variant={category === c.value ? 'secondary' : 'ghost'}
            size="sm"
            className={`h-7 text-xs font-medium ${
              category === c.value
                ? 'bg-primary/10 text-primary hover:bg-primary/15'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => onCategoryChange(c.value)}
          >
            {c.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
