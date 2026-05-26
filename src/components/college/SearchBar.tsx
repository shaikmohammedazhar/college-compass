interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
}

export function SearchBar({ query, onChange }: SearchBarProps) {
  return (
    <div className="mt-6">
      <label className="sr-only" htmlFor="college-search">
        Search colleges
      </label>
      <input
        id="college-search"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by college name, course, or location"
        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none transition focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
      />
    </div>
  );
}
