import { College } from '@/types/college';

interface FilterSidebarProps {
  colleges: College[];
  locationFilter: string;
  setLocationFilter: (value: string) => void;
  maxFees: number | null;
  setMaxFees: (value: number | null) => void;
  minRating: number | null;
  setMinRating: (value: number | null) => void;
  feeOptions: number[];
  ratingOptions: number[];
}

export function FilterSidebar({
  colleges,
  locationFilter,
  setLocationFilter,
  maxFees,
  setMaxFees,
  minRating,
  setMinRating,
  feeOptions,
  ratingOptions
}: FilterSidebarProps) {
  const locations = Array.from(new Set(colleges.map((college) => college.location))).sort();

  return (
    <div className="card-surface">
      <h2 className="text-xl font-semibold text-slate-900">Filters</h2>
      <div className="mt-6 space-y-6">
        <div>
          <label className="mb-3 block text-sm font-medium text-slate-700">Location</label>
          <select
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
          >
            <option value="All">All locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium text-slate-700">Max fees</label>
          <div className="grid gap-3 sm:grid-cols-2">
            {feeOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMaxFees(option)}
                className={`rounded-3xl border px-4 py-3 text-left text-sm transition ${
                  maxFees === option ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                ₹{option.toLocaleString()}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setMaxFees(null)}
              className="rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700 hover:bg-slate-200"
            >
              Any fees
            </button>
          </div>
        </div>

        <div>
          <label className="mb-3 block text-sm font-medium text-slate-700">Min rating</label>
          <div className="grid gap-3 sm:grid-cols-2">
            {ratingOptions.map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setMinRating(rating)}
                className={`rounded-3xl border px-4 py-3 text-left text-sm transition ${
                  minRating === rating ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {rating.toFixed(1)}+
              </button>
            ))}
            <button
              type="button"
              onClick={() => setMinRating(null)}
              className="rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700 hover:bg-slate-200"
            >
              Any rating
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
