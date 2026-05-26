import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white px-8 py-14 text-center shadow-card">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">No results</p>
      <h2 className="mt-4 text-2xl font-semibold text-slate-900">{title}</h2>
      <p className="mt-3 max-w-xl mx-auto text-sm leading-7 text-slate-600">{description}</p>
      {actionLabel && actionHref ? (
        <div className="mt-8">
          <Link href={actionHref} className="button-primary bg-primary-600 hover:bg-primary-700">
            {actionLabel}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
