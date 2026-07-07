import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-3 p-8 text-center">
      <FileQuestion className="text-muted-foreground/60 size-10" />
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground text-sm">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/quizzes" className={buttonVariants()}>
        Back to quizzes
      </Link>
    </div>
  );
}
