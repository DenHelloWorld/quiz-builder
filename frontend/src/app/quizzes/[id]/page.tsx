import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { ApiError } from '@/features/quizzes/api/api-error';
import { getQuiz } from '@/features/quizzes/api/quizzes';
import { QuizDetail } from '@/features/quizzes/components/QuizDetail/QuizDetail';

type Props = {
  params: Promise<{ id: string }>;
};

export default async function QuizDetailPage({ params }: Props) {
  const { id } = await params;

  let quiz;
  try {
    quiz = await getQuiz(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }

  return (
    <div className="mx-auto w-full max-w-2xl p-8">
      <Link
        href="/quizzes"
        className={buttonVariants({ variant: 'outline', className: 'mb-6' })}
      >
        <ArrowLeft className="size-4" />
        Back to quizzes
      </Link>
      <h1 className="mb-6 text-2xl font-semibold">{quiz.title}</h1>
      <QuizDetail quiz={quiz} />
    </div>
  );
}
