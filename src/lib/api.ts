export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type Movie = {
  id: number;
  title: string;
  type?: string;
  director?: string;
  budget?: string;
  location?: string;
  duration?: string;
  year?: string;
  createdAt?: string;
  updatedAt?: string;
};

export async function fetchMovies(page = 1, limit = 20): Promise<{ items: Movie[]; meta: { total: number; page: number; limit: number; hasMore: boolean } }> {
  const res = await fetch(`${API_BASE}/api/movies?page=${page}&limit=${limit}`);
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Fetch movies failed: ${res.status} ${txt}`);
  }
  return res.json();
}

export async function createMovie(payload: Partial<Movie>): Promise<Movie> {
  const res = await fetch(`${API_BASE}/api/movies`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || `Create movie failed: ${res.status}`);
  }
  return res.json();
}

export async function deleteMovie(id: number): Promise<{ success?: boolean; message?: string }> {
  const res = await fetch(`${API_BASE}/api/movies/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.message || `Delete failed: ${res.status}`);
  }
  return res.json();
}
