'use client';

import Link from 'next/link';
import { College } from '@/types/college';

interface CompareTableProps {
  colleges: College[];
}

export function CompareTable({ colleges }: CompareTableProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-card">
      <div className="grid gap-0 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span>Attribute</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">
            {college.name}
          </span>
        ))}
      </div>
      <div className="grid gap-0 border-b border-slate-200 px-6 py-4 text-sm text-slate-700 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span className="font-semibold text-slate-900">Location</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">{college.location}</span>
        ))}
      </div>
      <div className="grid gap-0 border-b border-slate-200 px-6 py-4 text-sm text-slate-700 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span className="font-semibold text-slate-900">Fees</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">₹{college.fees.toLocaleString()}</span>
        ))}
      </div>
      <div className="grid gap-0 border-b border-slate-200 px-6 py-4 text-sm text-slate-700 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span className="font-semibold text-slate-900">Rating</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">{college.rating.toFixed(1)} ★</span>
        ))}
      </div>
      <div className="grid gap-0 border-b border-slate-200 px-6 py-4 text-sm text-slate-700 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span className="font-semibold text-slate-900">Placements</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">{college.placements}</span>
        ))}
      </div>
      <div className="grid gap-0 px-6 py-4 text-sm text-slate-700 sm:grid-cols-[1.2fr_repeat(3,1fr)]">
        <span className="font-semibold text-slate-900">Top courses</span>
        {colleges.map((college) => (
          <span key={college.id} className="truncate text-right sm:text-left">{college.courses.slice(0, 3).join(', ')}</span>
        ))}
      </div>
      <div className="bg-slate-50 px-6 py-6 text-right">
        <Link href="/" className="button-primary bg-slate-900 hover:bg-slate-800">
          Continue searching
        </Link>
      </div>
    </div>
  );
}
