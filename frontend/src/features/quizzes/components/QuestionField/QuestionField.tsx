'use client';

import { useState } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { ListChecks, Plus, ToggleLeft, Trash2, Type } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Field } from '@/components/ui/field';
import { FieldErrorSlot } from '@/components/FieldErrorSlot';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CreateQuizFormValues } from '../../schemas/create-quiz.schema';
import styles from './QuestionField.module.css';

type Props = {
  index: number;
  removable: boolean;
  onRemove: () => void;
};

const QUESTION_TYPES = [
  { value: 'BOOLEAN', label: 'True / False', icon: ToggleLeft },
  { value: 'INPUT', label: 'Short answer', icon: Type },
  { value: 'CHECKBOX', label: 'Multiple choice', icon: ListChecks },
] as const;

const QUESTION_TYPE_LABELS = Object.fromEntries(
  QUESTION_TYPES.map(({ value, label }) => [value, label]),
);

const QUESTION_TYPE_ICONS = Object.fromEntries(
  QUESTION_TYPES.map(({ value, icon }) => [value, icon]),
);

export function QuestionField({ index, removable, onRemove }: Props) {
  const { control, register, setValue, formState } =
    useFormContext<CreateQuizFormValues>();
  const type = useWatch({ control, name: `questions.${index}.type` });
  const questionErrors = formState.errors.questions?.[index];

  function handleTypeChange(nextType: string | null) {
    switch (nextType) {
      case 'BOOLEAN':
        setValue(`questions.${index}`, {
          type: 'BOOLEAN',
          text: '',
          correctAnswer: true,
        });
        break;
      case 'INPUT':
        setValue(`questions.${index}`, {
          type: 'INPUT',
          text: '',
          correctAnswer: '',
        });
        break;
      case 'CHECKBOX':
      default:
        setValue(`questions.${index}`, {
          type: 'CHECKBOX',
          text: '',
          options: ['', ''],
          correctAnswer: [],
        });
        break;
    }
  }

  return (
    <div className={styles.field}>
      <div className={styles.field__header}>
        <Select
          items={QUESTION_TYPE_LABELS}
          value={type}
          onValueChange={handleTypeChange}
        >
          <SelectTrigger className={styles.field__type}>
            <SelectValue>
              {(value) => {
                const Icon =
                  QUESTION_TYPE_ICONS[
                    value as keyof typeof QUESTION_TYPE_ICONS
                  ];
                return (
                  <>
                    <Icon className="size-4" />
                    {
                      QUESTION_TYPE_LABELS[
                        value as keyof typeof QUESTION_TYPE_LABELS
                      ]
                    }
                  </>
                );
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {QUESTION_TYPES.map(({ value, label, icon: Icon }) => (
              <SelectItem key={value} value={value}>
                <Icon className="size-4" />
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {removable && (
          <Button
            type="button"
            variant="destructive"
            size="icon"
            aria-label="Remove question"
            onClick={onRemove}
          >
            <Trash2 className="size-4" />
          </Button>
        )}
      </div>

      <Field data-invalid={!!questionErrors?.text}>
        <Input
          id={`questions.${index}.text`}
          aria-label="Question"
          placeholder="Enter your question"
          {...register(`questions.${index}.text`)}
        />
        <FieldErrorSlot errors={[questionErrors?.text]} />
      </Field>

      {type === 'BOOLEAN' && (
        <Controller
          control={control}
          name={`questions.${index}.correctAnswer`}
          render={({ field }) => (
            <RadioGroup
              value={String(field.value)}
              onValueChange={(value) => field.onChange(value === 'true')}
              className="flex gap-6"
            >
              <Label className="hover:bg-muted flex items-center gap-2 rounded-lg px-2 py-1">
                <RadioGroupItem value="true" />
                True
              </Label>
              <Label className="hover:bg-muted flex items-center gap-2 rounded-lg px-2 py-1">
                <RadioGroupItem value="false" />
                False
              </Label>
            </RadioGroup>
          )}
        />
      )}

      {type === 'INPUT' && (
        <Field
          data-invalid={!!questionErrors && 'correctAnswer' in questionErrors}
        >
          <Label htmlFor={`questions.${index}.correctAnswer`}>
            Correct answer
          </Label>
          <Input
            id={`questions.${index}.correctAnswer`}
            {...register(`questions.${index}.correctAnswer`)}
          />
          <FieldErrorSlot
            errors={[
              questionErrors && 'correctAnswer' in questionErrors
                ? questionErrors.correctAnswer
                : undefined,
            ]}
          />
        </Field>
      )}

      {type === 'CHECKBOX' && <CheckboxOptions index={index} />}
    </div>
  );
}

type CheckboxOptionsProps = {
  index: number;
};

function CheckboxOptions({ index }: CheckboxOptionsProps) {
  const { control, register, setValue } =
    useFormContext<CreateQuizFormValues>();
  const options =
    useWatch({ control, name: `questions.${index}.options` }) ?? [];

  // Correct answers are tracked by option INDEX, not by option text: two
  // options can have identical text (the two default blank options, or a
  // user typing the same answer twice), and `correctAnswer` alone can't
  // distinguish which one is meant.
  const [checkedIndices, setCheckedIndices] = useState<Set<number>>(
    () => new Set(),
  );

  function syncCorrectAnswer(nextChecked: Set<number>, nextOptions: string[]) {
    setValue(
      `questions.${index}.correctAnswer`,
      nextOptions.filter((_, i) => nextChecked.has(i)),
    );
  }

  function toggleCorrectAnswer(optionIndex: number, checked: boolean) {
    const next = new Set(checkedIndices);
    if (checked) {
      next.add(optionIndex);
    } else {
      next.delete(optionIndex);
    }
    setCheckedIndices(next);
    syncCorrectAnswer(next, options);
  }

  function handleOptionTextChange(optionIndex: number, value: string) {
    if (!checkedIndices.has(optionIndex)) {
      return;
    }
    const nextOptions = options.map((option, i) =>
      i === optionIndex ? value : option,
    );
    syncCorrectAnswer(checkedIndices, nextOptions);
  }

  function addOption() {
    setValue(`questions.${index}.options`, [...options, '']);
  }

  function removeOption(optionIndex: number) {
    const nextOptions = options.filter((_, i) => i !== optionIndex);
    const nextChecked = new Set(
      [...checkedIndices]
        .filter((i) => i !== optionIndex)
        .map((i) => (i > optionIndex ? i - 1 : i)),
    );
    setCheckedIndices(nextChecked);
    setValue(`questions.${index}.options`, nextOptions);
    syncCorrectAnswer(nextChecked, nextOptions);
  }

  return (
    <div className={styles.field__options}>
      <Label>Options (check the correct ones)</Label>
      {options.map((option, optionIndex) => (
        <div key={optionIndex} className={styles.field__option}>
          <Checkbox
            checked={checkedIndices.has(optionIndex)}
            onCheckedChange={(checked) =>
              toggleCorrectAnswer(optionIndex, checked === true)
            }
          />
          <Input
            className={styles['field__option-input']}
            {...register(`questions.${index}.options.${optionIndex}`, {
              onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                handleOptionTextChange(optionIndex, event.target.value),
            })}
            placeholder={`Option ${optionIndex + 1}`}
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            aria-label="Remove option"
            disabled={options.length <= 2}
            className={cn(options.length <= 2 && 'invisible')}
            onClick={() => removeOption(optionIndex)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        className="self-start"
        onClick={addOption}
      >
        <Plus className="size-4" />
        Add option
      </Button>
    </div>
  );
}
