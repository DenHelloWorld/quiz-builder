'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, PackageOpen, Plus, Trash2 } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteQuiz } from '../../api/quizzes';
import type { QuizListItem } from '../../api/types';
import styles from './QuizList.module.css';

type Props = {
  initialQuizzes: QuizListItem[];
};

export function QuizList({ initialQuizzes }: Props) {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await deleteQuiz(id);
      setQuizzes((prev) => prev.filter((quiz) => quiz.id !== id));
    } finally {
      setDeletingId(null);
    }
  }

  if (quizzes.length === 0) {
    return (
      <div className={styles.empty}>
        <PackageOpen className={styles.empty__icon} />
        <p className={styles.empty__text}>
          No quizzes yet. Create one to get started.
        </p>
        <Link href="/create" className={buttonVariants()}>
          <Plus className="size-4" />
          Create quiz
        </Link>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {quizzes.map((quiz) => (
        <li key={quiz.id}>
          <Card className={styles.list__item}>
            <Link href={`/quizzes/${quiz.id}`} className={styles.list__link}>
              <span className={styles['list__link-text']}>
                <p className={styles.list__title}>{quiz.title}</p>
                <p className={styles.list__count}>
                  {quiz.questionCount}{' '}
                  {quiz.questionCount === 1 ? 'question' : 'questions'}
                </p>
              </span>
              <ChevronRight className={styles['list__link-icon']} />
            </Link>
            <div className={styles.list__divider} />
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    aria-label="Delete quiz"
                    disabled={deletingId === quiz.id}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                }
              />
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this quiz?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete &quot;{quiz.title}&quot; and
                    cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => handleDelete(quiz.id)}
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Card>
        </li>
      ))}
    </ul>
  );
}
