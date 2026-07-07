import { QuestionType } from '@prisma/client';

export class QuizListItemDto {
  id: string;
  title: string;
  createdAt: Date;
  questionCount: number;
}

export class QuestionResponseDto {
  id: string;
  type: QuestionType;
  text: string;
  options: string[] | null;
  correctAnswer: string | boolean | string[];
  order: number;
}

export class QuizDetailDto {
  id: string;
  title: string;
  createdAt: Date;
  questions: QuestionResponseDto[];
}
