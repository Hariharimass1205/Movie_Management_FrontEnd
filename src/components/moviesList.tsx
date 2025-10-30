import React from "react";
import { fetchMovies, deleteMovie } from "../lib/api";
import { useInfiniteScroll } from "../hooks/scroolFecthh";
import AddMovieForm from "./AddMovieForm";

type Movie = {
  id: number;
  title: string;
  director?: string;
  year?: string;
  createdAt?: string;
};

export default function MoviesList() {
  const {
    items,
    hasMore,
    loading,
    error,
    loaderRef,
    refresh,
    prependItem,
    removeItemById,
  } = useInfiniteScroll<Movie>(fetchMovies, 1, 20);

  const handleCreated = (movie: Movie) => {
    prependItem(movie);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this movie?")) return;
    try {
      await deleteMovie(id);
      removeItemById(id);
    } catch (err) {
      alert((err as Error).message || "Delete failed");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Favorite Movies & TV Shows</h2>

      <AddMovieForm onCreated={handleCreated} />

      <div style={{ display: "grid", gap: 12 }}>
        {items.map((m) => (
          <div key={m.id} style={{ padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{m.title}</strong>
                <div style={{ fontSize: 13, color: "#666" }}>{m.director} • {m.year}</div>
                <div style={{ fontSize: 12, color: "#999" }}>{m.createdAt ? new Date(m.createdAt).toLocaleString() : ""}</div>
              </div>
              <div>
                <button style={{ marginRight: 8 }} onClick={() => alert("Edit UI not implemented here")}>Edit</button>
                <button onClick={() => handleDelete(m.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div ref={loaderRef as any} style={{ height: 24, marginTop: 12 }}>
        {loading && <div>Loading more...</div>}
        {!hasMore && <div style={{ textAlign: "center", color: "#666" }}>No more movies</div>}
        {error && <div style={{ color: "red" }}>Error: {error.message}</div>}
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => refresh()}>Refresh</button>
      </div>
    </div>
  );
}
