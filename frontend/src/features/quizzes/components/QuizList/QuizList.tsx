'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PackageOpen, Plus, Trash2 } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
              <p className={styles.list__title}>{quiz.title}</p>
              <p className={styles.list__count}>
                {quiz.questionCount}{' '}
                {quiz.questionCount === 1 ? 'question' : 'questions'}
              </p>
            </Link>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              aria-label="Delete quiz"
              disabled={deletingId === quiz.id}
              onClick={() => handleDelete(quiz.id)}
            >
              <Trash2 className="size-4" />
            </Button>
          </Card>
        </li>
      ))}
    </ul>
  );
}
