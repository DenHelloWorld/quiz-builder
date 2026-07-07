import { Check, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { QUESTION_TYPE_ICONS, QUESTION_TYPE_LABELS } from '../../constants';
import type { Question, QuizDetail as QuizDetailType } from '../../api/types';
import styles from './QuizDetail.module.css';

type Props = {
  quiz: QuizDetailType;
};

export function QuizDetail({ quiz }: Props) {
  return (
    <ul className={styles.detail}>
      {quiz.questions.map((question) => (
        <QuestionView key={question.id} question={question} />
      ))}
    </ul>
  );
}

function QuestionView({ question }: { question: Question }) {
  const Icon = QUESTION_TYPE_ICONS[question.type];

  return (
    <li className={styles.question}>
      <div className={styles.question__header}>
        <Icon className="size-4" />
        {QUESTION_TYPE_LABELS[question.type]}
      </div>
      <p className={styles.question__text}>{question.text}</p>

      {question.type === 'BOOLEAN' && (
        <p className={styles.question__answer}>
          Correct answer: {question.correctAnswer ? 'True' : 'False'}
        </p>
      )}

      {question.type === 'INPUT' && (
        <p className={styles.question__answer}>
          Correct answer: {question.correctAnswer as string}
        </p>
      )}

      {question.type === 'CHECKBOX' && (
        <ul className={styles.question__options}>
          {(question.options ?? []).map((option, index) => {
            const isCorrect = (question.correctAnswer as string[]).includes(
              option,
            );
            return (
              <li
                key={`${question.id}-${index}`}
                className={cn(
                  styles.question__option,
                  isCorrect
                    ? styles['question__option--correct']
                    : styles['question__option--incorrect'],
                )}
              >
                {isCorrect ? (
                  <Check className="size-4" />
                ) : (
                  <X className="size-4" />
                )}
                {option}
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}
