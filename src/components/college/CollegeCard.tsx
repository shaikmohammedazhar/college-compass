'use client';

import Link from 'next/link';
import { College } from '@/types/college';

interface CollegeCardProps {
  college: College;
  isSelected: boolean;
  onToggleCompare: (collegeId: number) => void;
}

export function CollegeCard({ college, isSelected, onToggleCompare }: CollegeCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-2xl">
      <Link href={`/college/${college.id}`} className="block">
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <img src={college.image} alt={college.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        </div>
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{college.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{college.location}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            {college.rating.toFixed(1)}★
          </span>
        </div>
        <p className="text-sm text-slate-600">{college.overview.substring(0, 90)}…</p>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <span className="rounded-2xl bg-slate-100 px-3 py-2">₹{college.fees.toLocaleString()}</span>
          <span className="rounded-2xl bg-slate-100 px-3 py-2">{college.placements}</span>
        </div>
        <button
          type="button"
          onClick={() => onToggleCompare(college.id)}
          className={`w-full rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
            isSelected ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {isSelected ? 'Remove from compare' : 'Add to compare'}
        </button>
      </div>
    </article>
  );
}
