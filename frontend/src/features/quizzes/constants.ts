import { ListChecks, ToggleLeft, Type } from 'lucide-react';

export const QUESTION_TYPES = [
  { value: 'BOOLEAN', label: 'True / False', icon: ToggleLeft },
  { value: 'INPUT', label: 'Short answer', icon: Type },
  { value: 'CHECKBOX', label: 'Multiple choice', icon: ListChecks },
] as const;

export const QUESTION_TYPE_LABELS = Object.fromEntries(
  QUESTION_TYPES.map(({ value, label }) => [value, label]),
);

export const QUESTION_TYPE_ICONS = Object.fromEntries(
  QUESTION_TYPES.map(({ value, icon }) => [value, icon]),
);
