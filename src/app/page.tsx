'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { colleges } from '@/data/colleges';
import { College } from '@/types/college';
import { filterColleges } from '@/utils/filters';
import { CollegeGrid } from '@/components/college/CollegeGrid';
import { SearchBar } from '@/components/college/SearchBar';
import { FilterSidebar } from '@/components/college/FilterSidebar';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCompareStore } from '@/store/compareStore';

const feeOptions = [100000, 200000, 350000, 500000];
const ratingOptions = [4, 4.5, 5];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [maxFees, setMaxFees] = useState<number | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const compareSelection = useCompareStore((state) => state.selectedCollegeIds);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 400);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredColleges = useMemo<College[]>(() => {
    return filterColleges(colleges, {
      query: searchQuery,
      location: locationFilter,
      maxFees,
      minRating
    });
  }, [searchQuery, locationFilter, maxFees, minRating]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col gap-6 rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-primary-600 px-8 py-12 text-white shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-sky-200">CollegeCompass</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Discover the right college faster with modern search and comparison tools.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-100 sm:text-lg">
            Explore top Indian colleges, compare offers side-by-side, and get tailored recommendations based on rank.
          </p>
        </div>
        <div className="space-y-3 text-sm sm:text-right">
          <p>Compare selected colleges: <strong>{compareSelection.length}</strong></p>
          <Link href="/compare" className="inline-flex rounded-full bg-white px-5 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100">
            View compare page
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-6">
          <div className="card-surface">
            <h2 className="text-xl font-semibold text-slate-900">Quick search</h2>
            <p className="mt-2 text-sm text-slate-600">Filter by location, fees, and rating to narrow your options.</p>
            <SearchBar query={searchQuery} onChange={setSearchQuery} />
          </div>
          <FilterSidebar
            colleges={colleges}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            maxFees={maxFees}
            setMaxFees={setMaxFees}
            minRating={minRating}
            setMinRating={setMinRating}
            feeOptions={feeOptions}
            ratingOptions={ratingOptions}
          />
        </aside>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 rounded-[2rem] bg-white px-6 py-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Results</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900">{filteredColleges.length} colleges found</h2>
            </div>
            <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
              {locationFilter !== 'All' ? locationFilter : 'All locations'} · {minRating ? `${minRating}+ rating` : 'Any rating'} · {maxFees ? `₹${maxFees.toLocaleString()} max` : 'Any fees'}
            </div>
          </div>

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <LoadingSkeleton key={index} />
              ))}
            </div>
          ) : filteredColleges.length === 0 ? (
            <EmptyState
              title="No colleges match your search"
              description="Try broadening your filters or searching with a different keyword."
            />
          ) : (
            <CollegeGrid colleges={filteredColleges} />
          )}
        </div>
      </div>
    </section>
  );
}
