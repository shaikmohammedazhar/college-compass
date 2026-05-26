'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { colleges } from '@/data/colleges';
import { CollegeTabs } from '@/components/college/CollegeTabs';
import { EmptyState } from '@/components/ui/EmptyState';
import { College } from '@/types/college';

const tabItems = ['Overview', 'Courses', 'Placements', 'Reviews', 'Fees'] as const;

type TabKey = (typeof tabItems)[number];

export default function CollegeDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<TabKey>('Overview');
  const id = Number(params?.id);

  const college = useMemo<College | undefined>(() => colleges.find((item) => item.id === id), [id]);

  if (!college) {
    return (
      <section className="mx-auto flex min-h-[calc(100vh-160px)] max-w-5xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <EmptyState
          title="College not found"
          description="Either the id is invalid or the college listing has changed. Return to the homepage to continue exploring."
          actionLabel="Back to listings"
          actionHref="/"
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4 rounded-[2rem] bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">College profile</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">{college.name}</h1>
            <p className="mt-2 text-sm text-slate-600">{college.location} · ₹{college.fees.toLocaleString()} fees · {college.placements} placements</p>
          </div>
          <Link href="/" className="button-primary bg-slate-900 hover:bg-slate-800">
            Back to search
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {college.gallery.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${college.name} campus ${index + 1}`}
                  className="h-48 w-full rounded-3xl object-cover shadow-sm"
                  loading="lazy"
                />
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                <span className="rounded-full bg-white px-3 py-2 shadow-sm">Rating {college.rating.toFixed(1)}</span>
                <span className="rounded-full bg-white px-3 py-2 shadow-sm">Acceptance {college.acceptanceRate}%</span>
                <span className="rounded-full bg-white px-3 py-2 shadow-sm">Established {college.yearEstablished}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-700">{college.overview}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Quick stats</h2>
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-700">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-slate-500">Annual fees</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">₹{college.fees.toLocaleString()}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-slate-500">Placement rate</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">{college.placements}</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-700">
                <p className="text-slate-500">Top courses</p>
                <p className="mt-2 font-medium text-slate-900">{college.courses.slice(0, 3).join(', ')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card-surface">
        <CollegeTabs college={college} activeTab={activeTab} onChange={setActiveTab} />
      </div>
    </section>
  );
}
