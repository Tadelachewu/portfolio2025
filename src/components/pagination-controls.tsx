'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type PaginationControlsProps = {
  page: number;
  totalPages: number;
  start: number;
  end: number;
  total: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  hrefForPage: (page: number) => string;
  scrollTargetId?: string;
};

// Floats just above the sticky wave footer (h-12 band + wave) while its section is on screen.
// Page buttons are real links (?page=2) that search engines can follow; for visitors the click
// is handled in place and only the URL is updated.
export default function PaginationControls({ page, totalPages, start, end, total, itemLabel, onPageChange, hrefForPage, scrollTargetId }: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  const goTo = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    onPageChange(next);
    // replaceState keeps "Back" leaving the section, as before, while the URL stays shareable.
    window.history.replaceState(null, '', hrefForPage(next));
    if (scrollTargetId) {
      document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepButton = (target: number, disabled: boolean, label: string, children: React.ReactNode) =>
    disabled ? (
      <Button variant="ghost" size="sm" className="rounded-full" disabled aria-label={label}>
        {children}
      </Button>
    ) : (
      <Button asChild variant="ghost" size="sm" className="rounded-full">
        <a href={hrefForPage(target)} onClick={goTo(target)} aria-label={label} rel={target < page ? 'prev' : 'next'}>
          {children}
        </a>
      </Button>
    );

  return (
    <nav
      aria-label={`${itemLabel} pagination`}
      className="sticky bottom-[6.75rem] z-30 mx-auto mt-10 flex w-fit items-center gap-1 rounded-full border bg-background/90 p-1.5 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/75"
    >
      {stepButton(page - 1, page === 1, 'Previous page', (
        <>
          <ChevronLeft className="h-4 w-4 sm:mr-1" />
          <span className="hidden sm:inline">Back</span>
        </>
      ))}
      <div className="hidden sm:flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <Button
            key={n}
            asChild
            variant={n === page ? 'default' : 'ghost'}
            size="icon"
            className={cn('h-8 w-8 rounded-full text-xs', n !== page && 'text-muted-foreground')}
          >
            <a
              href={hrefForPage(n)}
              onClick={goTo(n)}
              aria-current={n === page ? 'page' : undefined}
              aria-label={`Page ${n}`}
            >
              {n}
            </a>
          </Button>
        ))}
      </div>
      <span className="px-2 text-xs font-medium tabular-nums text-muted-foreground">
        <span className="sm:hidden">{page} / {totalPages} · </span>
        {start + 1}–{end} of {total}
      </span>
      {stepButton(page + 1, page === totalPages, 'Next page', (
        <>
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4 sm:ml-1" />
        </>
      ))}
    </nav>
  );
}
