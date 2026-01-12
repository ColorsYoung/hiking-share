export interface Trip {
  id: string;
  title: string;
  location: string;
  date: string; // ISO date string
  difficulty: 1 | 2 | 3;
  members: {
    current: number;
    max: number;
  };
  budget: number; // Total budget
  costPerPerson: number; // Calculated
  description: string;
  image: string;
  images?: string[]; // Multiple images for gallery
  checklist: string[];
  status: "open" | "full" | "completed" | "cancelled";
  category: "Hiking" | "Trekking" | "Camping" | "Climbing";
}

export interface TripFormData {
  title: string;
  location: string;
  date: string;
  maxMembers: number;
  difficulty: 1 | 2 | 3;
  expenses: {
    van: number;
    porter: number;
    food: number;
  };
}
