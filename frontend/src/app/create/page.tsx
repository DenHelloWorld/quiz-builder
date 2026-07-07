import { QuizCreateForm } from '@/features/quizzes/components/QuizCreateForm/QuizCreateForm';

export default function CreateQuizPage() {
  return (
    <div className="mx-auto w-full max-w-2xl p-8">
      <h1 className="mb-6 text-2xl font-semibold">Create a quiz</h1>
      <QuizCreateForm />
    </div>
  );
}
