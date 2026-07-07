import { z } from 'zod';

const booleanQuestionSchema = z.object({
  type: z.literal('BOOLEAN'),
  text: z.string().min(1, 'Question text is required'),
  correctAnswer: z.boolean(),
});

const inputQuestionSchema = z.object({
  type: z.literal('INPUT'),
  text: z.string().min(1, 'Question text is required'),
  correctAnswer: z.string().min(1, 'Answer is required'),
});

const checkboxQuestionSchema = z
  .object({
    type: z.literal('CHECKBOX'),
    text: z.string().min(1, 'Question text is required'),
    options: z
      .array(z.string().min(1, 'Option cannot be empty'))
      .min(2, 'At least 2 options are required'),
    correctAnswer: z
      .array(z.string())
      .min(1, 'Select at least one correct answer'),
  })
  .refine(
    (question) =>
      question.correctAnswer.every((answer) =>
        question.options.includes(answer),
      ),
    {
      message: 'Correct answers must match one of the options',
      path: ['correctAnswer'],
    },
  );

export const questionSchema = z.discriminatedUnion('type', [
  booleanQuestionSchema,
  inputQuestionSchema,
  checkboxQuestionSchema,
]);

export const createQuizSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  questions: z.array(questionSchema).min(1, 'Add at least one question'),
});

export type CreateQuizFormValues = z.infer<typeof createQuizSchema>;
export type QuestionFormValues = z.infer<typeof questionSchema>;
