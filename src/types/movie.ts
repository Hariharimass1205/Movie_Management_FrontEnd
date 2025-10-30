export interface Movie {
    id?: number;
    title: string;
    type: "Movie" | "TV Show";
    director: string;
    budget?: string;
    location?: string;
    duration?: string;
    yearOrTime?: string;
    notes?: string;
    createdAt?: string;
    updatedAt?: string;
  }
  