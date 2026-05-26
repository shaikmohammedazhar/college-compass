'use client';

import Link from 'next/link';
import { useCompareStore } from '@/store/compareStore';
import { colleges } from '@/data/colleges';
import { CompareTable } from '@/components/compare/CompareTable';
import { EmptyState } from '@/components/ui/EmptyState';

export default function ComparePage() {
  const selectedCollegeIds = useCompareStore((state) => state.selectedCollegeIds);
  const clearSelection = useCompareStore((state) => state.clearSelection);
  const selectedColleges = colleges.filter((college) => selectedCollegeIds.includes(college.id));

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-[2rem] bg-white px-6 py-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Compare colleges</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Side-by-side decision workflow.</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="button-primary bg-slate-900 hover:bg-slate-800">
            Back to listing
          </Link>
          <button type="button" onClick={clearSelection} className="button-primary bg-slate-100 text-slate-900 hover:bg-slate-200">
            Clear selection
          </button>
        </div>
      </div>

      {selectedColleges.length < 2 ? (
        <EmptyState
          title="Add at least 2 colleges to compare"
          description="Select colleges from the homepage to enable a richer side-by-side comparison workflow."
          actionLabel="Go to search"
          actionHref="/"
        />
      ) : (
        <CompareTable colleges={selectedColleges} />
      )}
    </section>
  );
}
