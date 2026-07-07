export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export type QuizListItem = {
  id: string;
  title: string;
  createdAt: string;
  questionCount: number;
};

export type Question = {
  id: string;
  type: QuestionType;
  text: string;
  options: string[] | null;
  correctAnswer: string | boolean | string[];
  order: number;
};

export type QuizDetail = {
  id: string;
  title: string;
  createdAt: string;
  questions: Question[];
};

export type CreateQuestionInput = {
  type: QuestionType;
  text: string;
  options?: string[];
  correctAnswer: string | boolean | string[];
};

export type CreateQuizInput = {
  title: string;
  questions: CreateQuestionInput[];
};
