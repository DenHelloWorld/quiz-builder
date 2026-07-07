import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { QuestionResponseDto, QuizDetailDto, QuizListItemDto } from './dto/quiz-response.dto';
import { Question, QuestionType } from '@prisma/client';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateQuizDto): Promise<QuizDetailDto> {
    const quiz = await this.prisma.quiz.create({
      data: {
        title: dto.title,
        questions: {
          create: dto.questions.map((q, index) => ({
            type: q.type,
            text: q.text,
            options:
              q.type === QuestionType.CHECKBOX ? JSON.stringify(q.options ?? []) : null,
            correctAnswer:
              q.type === QuestionType.CHECKBOX
                ? JSON.stringify(q.correctAnswer)
                : String(q.correctAnswer),
            order: index,
          })),
        },
      },
      include: { questions: true },
    });

    return {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt,
      questions: quiz.questions.map((q) => this.toQuestionResponse(q)),
    };
  }

  async findAll(): Promise<QuizListItemDto[]> {
    const quizzes = await this.prisma.quiz.findMany({
      include: { _count: { select: { questions: true } } },
      orderBy: { createdAt: 'desc' },
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt,
      questionCount: quiz._count.questions,
    }));
  }

  async findOne(id: string): Promise<QuizDetailDto> {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: { questions: { orderBy: { order: 'asc' } } },
    });

    if (!quiz) {
      throw new NotFoundException(`Quiz with id ${id} not found`);
    }

    return {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt,
      questions: quiz.questions.map((q) => this.toQuestionResponse(q)),
    };
  }

  async remove(id: string): Promise<{ id: string }> {
    const quiz = await this.prisma.quiz.findUnique({ where: { id } });
    if (!quiz) {
      throw new NotFoundException(`Quiz with id ${id} not found`);
    }
    await this.prisma.quiz.delete({ where: { id } });
    return { id };
  }

  private toQuestionResponse(question: Question): QuestionResponseDto {
    return {
      id: question.id,
      type: question.type,
      text: question.text,
      order: question.order,
      options: question.options ? JSON.parse(question.options) : null,
      correctAnswer:
        question.type === QuestionType.CHECKBOX
          ? JSON.parse(question.correctAnswer)
          : question.type === QuestionType.BOOLEAN
            ? question.correctAnswer === 'true'
            : question.correctAnswer,
    };
  }
}
