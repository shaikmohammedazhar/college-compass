'use client';

import { useState } from 'react';
import { colleges } from '@/data/colleges';
import { PredictorForm } from '@/components/predictor/PredictorForm';
import { EmptyState } from '@/components/ui/EmptyState';
import { College } from '@/types/college';

const recommendationBuckets = [
  { maxRank: 1000, collegeId: 1 },
  { maxRank: 2500, collegeId: 4 },
  { maxRank: 5000, collegeId: 5 },
  { maxRank: 10000, collegeId: 7 },
  { maxRank: 25000, collegeId: 8 },
  { maxRank: Infinity, collegeId: 9 }
];

export default function PredictorPage() {
  const [exam, setExam] = useState('JEE Main');
  const [rank, setRank] = useState('');
  const [recommendations, setRecommendations] = useState<College[]>([]);
  const [error, setError] = useState('');

  const handlePredict = (selectedExam: string, rankValue: string) => {
    setExam(selectedExam);
    setRank(rankValue);
    setError('');

    const parsedRank = Number(rankValue);
    if (!rankValue || Number.isNaN(parsedRank) || parsedRank <= 0) {
      setError('Please enter a valid positive rank to get a recommendation.');
      setRecommendations([]);
      return;
    }

    const bucket = recommendationBuckets.find((item) => parsedRank <= item.maxRank) ?? recommendationBuckets.at(-1);
    const matchedCollege = colleges.find((college) => college.id === bucket?.collegeId);
    setRecommendations(matchedCollege ? [matchedCollege] : []);
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-[2rem] bg-primary-600 px-6 py-8 text-white shadow-card sm:px-10">
        <p className="text-sm uppercase tracking-[0.22em] text-sky-100">Predictor tool</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Find the best college recommendation for your rank.</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-100 sm:text-base">
          Enter your exam and rank to get a data-driven recommendation from the CollegeCompass mock dataset.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card-surface">
          <PredictorForm onPredict={handlePredict} defaultExam={exam} defaultRank={rank} error={error} />
        </div>
        <div className="space-y-6 rounded-[2rem] bg-white p-6 shadow-card">
          <h2 className="text-xl font-semibold text-slate-900">Recommendation preview</h2>
          <p className="text-sm text-slate-600">The predictor evaluates rank tiers and returns a college profile that matches your target range.</p>

          {recommendations.length === 0 ? (
            <EmptyState
              title="No recommendation yet"
              description="Submit your rank to see which college is best aligned with your profile."
            />
          ) : (
            <div className="space-y-4">
              {recommendations.map((college) => (
                <div key={college.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{college.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{college.location}</p>
                  <p className="mt-3 text-sm text-slate-700">{college.overview}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
                    <span className="rounded-full bg-white px-3 py-2 shadow-sm">Rating: {college.rating.toFixed(1)}</span>
                    <span className="rounded-full bg-white px-3 py-2 shadow-sm">Fees: ₹{college.fees.toLocaleString()}</span>
                    <span className="rounded-full bg-white px-3 py-2 shadow-sm">Placements: {college.placements}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
