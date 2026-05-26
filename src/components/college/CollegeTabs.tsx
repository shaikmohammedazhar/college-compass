'use client';

import { College } from '@/types/college';

interface CollegeTabsProps {
  college: College;
  activeTab: 'Overview' | 'Courses' | 'Placements' | 'Reviews' | 'Fees';
  onChange: (value: 'Overview' | 'Courses' | 'Placements' | 'Reviews' | 'Fees') => void;
}

const tabs = ['Overview', 'Courses', 'Placements', 'Reviews', 'Fees'] as const;

export function CollegeTabs({ college, activeTab, onChange }: CollegeTabsProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3 border-b border-slate-200 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">About the college</h2>
          <p className="leading-7 text-slate-700">{college.overview}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Location</p>
              <p className="mt-2 font-semibold text-slate-900">{college.location}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Acceptance rate</p>
              <p className="mt-2 font-semibold text-slate-900">{college.acceptanceRate}%</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Courses' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Top courses</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {college.courses.map((course) => (
              <div key={course} className="rounded-3xl bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">{course}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Placements' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Placement highlights</h2>
          <p className="leading-7 text-slate-700">{college.placements} - strong employer partnerships, consistent salary growth, and career guidance for students.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {college.placementHighlights.map((highlight) => (
              <div key={highlight} className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Reviews' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Student reviews</h2>
          <div className="space-y-4">
            {college.reviews.map((review, index) => (
              <div key={index} className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm leading-7 text-slate-700">“{review}”</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Fees' && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">Fee structure</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(college.feeStructure).map(([label, amount]) => (
              <div key={label} className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">₹{amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
