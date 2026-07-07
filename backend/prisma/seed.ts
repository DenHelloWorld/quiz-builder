import 'dotenv/config';
import { PrismaClient, QuestionType } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL }),
});

async function main() {
  await prisma.quiz.create({
    data: {
      title: 'General Knowledge',
      questions: {
        create: [
          {
            type: QuestionType.BOOLEAN,
            text: 'The Great Wall of China is visible from space with the naked eye.',
            correctAnswer: 'false',
            order: 0,
          },
          {
            type: QuestionType.INPUT,
            text: 'What is the capital of France?',
            correctAnswer: 'Paris',
            order: 1,
          },
          {
            type: QuestionType.CHECKBOX,
            text: 'Which of these are planets in our solar system?',
            options: JSON.stringify(['Mars', 'Sun', 'Jupiter', 'Moon']),
            correctAnswer: JSON.stringify(['Mars', 'Jupiter']),
            order: 2,
          },
        ],
      },
    },
  });

  console.log('Seeded 1 sample quiz.');
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
