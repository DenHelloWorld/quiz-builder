'use client';

import { useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Check, Plus } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Field } from '@/components/ui/field';
import { FieldErrorSlot } from '@/components/FieldErrorSlot';
import { ApiError } from '../../api/api-error';
import { createQuiz } from '../../api/quizzes';
import {
  createQuizSchema,
  type CreateQuizFormValues,
} from '../../schemas/create-quiz.schema';
import { QuestionField } from '../QuestionField/QuestionField';
import styles from './QuizCreateForm.module.css';

const emptyQuestion: CreateQuizFormValues['questions'][number] = {
  type: 'BOOLEAN',
  text: '',
  correctAnswer: true,
};

export function QuizCreateForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<CreateQuizFormValues>({
    resolver: zodResolver(createQuizSchema),
    defaultValues: { title: '', questions: [emptyQuestion] },
  });
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'questions',
  });

  async function onSubmit(values: CreateQuizFormValues) {
    setSubmitError(null);
    try {
      const quiz = await createQuiz(values);
      router.push(`/quizzes/${quiz.id}`);
    } catch (error) {
      setSubmitError(
        error instanceof ApiError ? error.message : 'Failed to create quiz',
      );
    }
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={styles.form}>
        <Field data-invalid={!!form.formState.errors.title}>
          <Label htmlFor="title">Quiz title</Label>
          <Input id="title" {...form.register('title')} />
          <FieldErrorSlot errors={[form.formState.errors.title]} />
        </Field>

        <ul className={styles.form__questions}>
          {fields.map((field, index) => (
            <li key={field.id}>
              <QuestionField
                index={index}
                removable={fields.length > 1}
                onRemove={() => remove(index)}
              />
            </li>
          ))}
        </ul>
        <FieldErrorSlot errors={[form.formState.errors.questions?.root]} />

        <div className={styles.form__actions}>
          <Button
            type="button"
            variant="outline"
            onClick={() => append(emptyQuestion)}
          >
            <Plus className="size-4" />
            Add question
          </Button>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            <Check className="size-4" />
            {form.formState.isSubmitting ? 'Creating…' : 'Create quiz'}
          </Button>
        </div>

        <FieldErrorSlot
          errors={[submitError ? { message: submitError } : undefined]}
        />
      </form>
    </FormProvider>
  );
}
