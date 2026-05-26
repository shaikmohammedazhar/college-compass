import Link from 'next/link';

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-semibold text-slate-900">
          CollegeCompass
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link href="/" className="transition hover:text-slate-900">
            Explore
          </Link>
          <Link href="/compare" className="transition hover:text-slate-900">
            Compare
          </Link>
          <Link href="/predictor" className="transition hover:text-slate-900">
            Predictor
          </Link>
        </nav>
      </div>
    </header>
  );
}
