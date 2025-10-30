import { useState } from "react";
import { createMovie } from "../lib/api";

type Props = { onCreated?: (movie: any) => void };

export default function AddMovieForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!title || !director) return setError("Title and director are required");
    setLoading(true);
    setError(null);
    try {
      const created = await createMovie({
        title,
        director,
        year,
        type: "Movie",
      });
      setTitle(""); setDirector(""); setYear("");
      onCreated?.(created);
    } catch (err: any) {
      setError(err.message || "Failed to create");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Director" value={director} onChange={e => setDirector(e.target.value)} />
      <input placeholder="Year" value={year} onChange={e => setYear(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add"}</button>
      {error && <div style={{ color: "red" }}>{error}</div>}
    </form>
  );
}
