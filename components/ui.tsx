import React from 'react';
import Link from 'next/link';

/** Shared primitives so every page uses the same sizes, radii and states. */

type ButtonVariant = 'filled' | 'tinted' | 'plain';

const BASE =
  'inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 select-none';

const SIZES = {
  regular: 'min-h-[44px] px-5 text-callout',
  small: 'min-h-[32px] px-3.5 text-subhead',
};

const VARIANTS: Record<ButtonVariant, string> = {
  filled: 'bg-accent text-on-accent hover:bg-accent/90 active:bg-accent/80',
  tinted: 'bg-label/[0.06] text-label hover:bg-label/10 active:bg-label/[0.14]',
  plain: 'text-accent hover:bg-accent/10 active:bg-accent/15',
};

export function buttonClass(variant: ButtonVariant = 'filled', size: keyof typeof SIZES = 'regular') {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="max-w-prose space-y-4">
      {eyebrow && <p className="text-subhead font-medium text-label-2">{eyebrow}</p>}
      <h1 className="text-title-1 text-label">{title}</h1>
      {children && <div className="text-lead text-label-2">{children}</div>}
    </header>
  );
}

export function SectionHeader({
  title,
  action,
  id,
}: {
  title: React.ReactNode;
  action?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id={id} className="text-title-2 text-label">
        {title}
      </h2>
      {action && (
        <Link href={action.href} className="text-callout text-accent hover:underline underline-offset-4">
          {action.label} <span aria-hidden="true">›</span>
        </Link>
      )}
    </div>
  );
}

/** A grouped, inset list in the manner of an iOS settings table. */
export function GroupedList({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <ul className={`rounded-card bg-surface divide-y divide-label/10 overflow-hidden ${className}`}>
      {children}
    </ul>
  );
}

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Segmented control. Renders as a radio group so it is keyboard and screen-reader friendly. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = options.findIndex((o) => o.value === value);
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % options.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + options.length) % options.length;
    else return;
    e.preventDefault();
    onChange(options[next].value);
    const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    buttons[next]?.focus();
  };

  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <div
        role="radiogroup"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="inline-flex gap-0.5 rounded-full bg-label/[0.06] p-0.5"
      >
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(o.value)}
              className={`min-h-[36px] whitespace-nowrap rounded-full px-4 text-subhead transition-colors ${
                selected
                  ? 'bg-surface font-semibold text-label shadow-sm ring-1 ring-label/5'
                  : 'text-label-2 hover:text-label'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
