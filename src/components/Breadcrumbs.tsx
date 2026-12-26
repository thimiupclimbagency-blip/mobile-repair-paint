import { ChevronRight } from 'lucide-react';
import { navigateTo } from '../lib/router';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onDark?: boolean;
}

export function Breadcrumbs({ items, onDark = false }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold ${
          onDark ? 'text-white/90' : 'text-ink/75'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />}
              {item.href && !isLast ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href!);
                  }}
                  className={`underline-offset-2 hover:underline ${onDark ? 'hover:text-accent-yellow' : 'hover:text-brand-dark'}`}
                >
                  {item.label}
                </a>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className={onDark ? 'text-accent-yellow font-bold' : 'text-ink font-bold'}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
