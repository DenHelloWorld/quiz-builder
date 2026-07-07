import { apiFetch } from './http';
import type { CreateQuizInput, QuizDetail, QuizListItem } from './types';

export function getQuizzes(): Promise<QuizListItem[]> {
  return apiFetch<QuizListItem[]>('/quizzes');
}

export function getQuiz(id: string): Promise<QuizDetail> {
  return apiFetch<QuizDetail>(`/quizzes/${id}`);
}

export function createQuiz(input: CreateQuizInput): Promise<QuizDetail> {
  return apiFetch<QuizDetail>('/quizzes', {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function deleteQuiz(id: string): Promise<{ id: string }> {
  return apiFetch<{ id: string }>(`/quizzes/${id}`, { method: 'DELETE' });
}
