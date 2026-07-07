import { getQuizzes } from '@/features/quizzes/api/quizzes';
import { QuizList } from '@/features/quizzes/components/QuizList/QuizList';

export default async function QuizzesPage() {
  const quizzes = await getQuizzes();

  return (
    <div className="mx-auto w-full max-w-2xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">My quizzes</h1>
      <QuizList initialQuizzes={quizzes} />
    </div>
  );
}
