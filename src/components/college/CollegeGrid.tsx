'use client';

import { College } from '@/types/college';
import { CollegeCard } from './CollegeCard';
import { useCompareStore } from '@/store/compareStore';

interface CollegeGridProps {
  colleges: College[];
}

export function CollegeGrid({ colleges }: CollegeGridProps) {
  const selectedCollegeIds = useCompareStore((state) => state.selectedCollegeIds);
  const toggleSelection = useCompareStore((state) => state.toggleSelection);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {colleges.map((college) => (
        <CollegeCard
          key={college.id}
          college={college}
          isSelected={selectedCollegeIds.includes(college.id)}
          onToggleCompare={toggleSelection}
        />
      ))}
    </div>
  );
}
