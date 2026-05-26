import type { College } from '@/types/college';

interface Filters {
  query: string;
  location: string;
  maxFees: number | null;
  minRating: number | null;
}

export function filterColleges(colleges: College[], filters: Filters) {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return colleges.filter((college) => {
    const matchesQuery =
      !normalizedQuery ||
      college.name.toLowerCase().includes(normalizedQuery) ||
      college.location.toLowerCase().includes(normalizedQuery) ||
      college.courses.some((course) => course.toLowerCase().includes(normalizedQuery));

    const matchesLocation = filters.location === 'All' || college.location === filters.location;
    const matchesFees = filters.maxFees === null || college.fees <= filters.maxFees;
    const matchesRating = filters.minRating === null || college.rating >= filters.minRating;

    return matchesQuery && matchesLocation && matchesFees && matchesRating;
  });
}
