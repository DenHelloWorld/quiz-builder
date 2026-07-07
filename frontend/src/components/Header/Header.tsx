'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ListChecks, Plus } from 'lucide-react';

import { ThemeToggle } from '@/components/theme-toggle';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '/quizzes', label: 'My Quizzes', icon: ListChecks },
  { href: '/create', label: 'Create Quiz', icon: Plus },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <Link href="/quizzes" className={styles.header__brand}>
          Quiz Builder
        </Link>

        <nav className={styles.header__nav}>
          {NAV_LINKS.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <Tooltip key={href}>
                <TooltipTrigger
                  render={
                    <Link
                      href={href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        styles.header__link,
                        isActive && styles['header__link--active'],
                      )}
                    >
                      <Icon className="size-4" />
                      <span className={styles['header__link-label']}>
                        {label}
                      </span>
                    </Link>
                  }
                />
                <TooltipContent className={styles.header__tooltip}>
                  {label}
                </TooltipContent>
              </Tooltip>
            );
          })}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
