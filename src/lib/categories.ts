import type { Category, Priority } from '@/hooks/useTodos';

export const categoryConfig: Record<Category, { label: string; color: string; bg: string }> = {
  personal: { label: 'Personal', color: 'text-violet-600', bg: 'bg-violet-100' },
  work: { label: 'Work', color: 'text-blue-600', bg: 'bg-blue-100' },
  shopping: { label: 'Shopping', color: 'text-emerald-600', bg: 'bg-emerald-100' },
  health: { label: 'Health', color: 'text-rose-600', bg: 'bg-rose-100' },
  learning: { label: 'Learning', color: 'text-amber-600', bg: 'bg-amber-100' },
};

export const priorityConfig: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  low: { label: 'Low', color: 'text-slate-500', bg: 'bg-slate-100', dot: 'bg-slate-400' },
  medium: { label: 'Medium', color: 'text-amber-600', bg: 'bg-amber-100', dot: 'bg-amber-400' },
  high: { label: 'High', color: 'text-red-600', bg: 'bg-red-100', dot: 'bg-red-500' },
};
