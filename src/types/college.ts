export interface College {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  placements: string;
  acceptanceRate: number;
  yearEstablished: number;
  image: string;
  gallery: string[];
  overview: string;
  courses: string[];
  reviews: string[];
  placementHighlights: string[];
  feeStructure: Record<string, number>;
}
