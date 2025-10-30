"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import router, { useRouter } from "next/navigation";

export default function HomePage() {
  const [movies, setMovies] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: "",
    type: "Movie",
    director: "",
    budget: "",
    location: "",
    duration: "",
    year: "",
  });

  const [editMovie, setEditMovie] = useState<any | null>(null); 
  const router = useRouter(); 
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    fetch("http://localhost:4000/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data.items || []))
      .catch((err) => console.error("Error fetching movies:", err));
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (editMovie) setEditMovie({ ...editMovie, [name]: value });
    else setForm({ ...form, [name]: value });
  };

  const handleAddMovie = async () => {
    const { title, director, location, duration, year } = form;
    if (!title || !director || !location || !duration || !year)
      return alert("Please fill all required fields");

    try {
      const res = await fetch("http://localhost:4000/api/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const saved = await res.json();
      if (res.ok) {
        setMovies([saved, ...movies]);
        setForm({
          title: "",
          type: "Movie",
          director: "",
          budget: "",
          location: "",
          duration: "",
          year: "",
        });
      } else {
        console.error("Error creating movie:", saved);
        alert("Failed to create movie. Check console for details.");
      }
    } catch (err) {
      console.error("Error adding movie:", err);
    }
  };

  const handleEdit = (movie: any) => {
    setEditMovie({ ...movie });
  };

  const handleUpdateMovie = async () => {
    if (!editMovie) return;

    try {
      const res = await fetch(
        `http://localhost:4000/api/movies/edit/${editMovie.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editMovie),
        }
      );

      const updated = await res.json();
      if (res.ok) {
        setMovies(movies.map((m) => (m.id === updated.id ? updated : m)));
        setEditMovie(null);
      } else {
        console.error("Error updating movie:", updated);
      }
    } catch (err) {
      console.error("Error updating movie:", err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch(`http://localhost:4000/api/movies/${id}`, {
        method: "DELETE",
      });
      setMovies(movies.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Error deleting movie:", err);
    }
  };

  return (
    <Box sx={{ p: 4 }}>
<Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      mb: 4,
      ml:70,
      flexWrap: "wrap",
      gap: 2,
    }}
  >
    <Typography variant="h4" fontWeight="bold">
       Movie Management
    </Typography>

    <Button
      variant="contained"
      color="primary"
      onClick={handleLogout}
      sx={{ minWidth: 150 }}
    >
      LogOut
    </Button>
  </Box>
      <Grid container spacing={2} justifyContent="center" mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={form.title}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            select
            fullWidth
            label="Type"
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            <MenuItem value="Movie">Movie</MenuItem>
            <MenuItem value="TV Show">TV Show</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Director"
            name="director"
            value={form.director}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Duration"
            name="duration"
            value={form.duration}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Year/Time"
            name="year"
            value={form.year}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleAddMovie}
            sx={{ height: "100%" }}
          >
            Add Movie
          </Button>
        </Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ maxWidth: "1200px",maxHeight: "450px", mx: "auto" }} >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Title</b></TableCell>
              <TableCell><b>Type</b></TableCell>
              <TableCell><b>Director</b></TableCell>
              <TableCell><b>Budget</b></TableCell>
              <TableCell><b>Location</b></TableCell>
              <TableCell><b>Duration</b></TableCell>
              <TableCell><b>Year/Time</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {movies.map((movie) => (
              <TableRow key={movie.id}>
                <TableCell>{movie.title}</TableCell>
                <TableCell>{movie.type}</TableCell>
                <TableCell>{movie.director}</TableCell>
                <TableCell>{movie.budget}</TableCell>
                <TableCell>{movie.location}</TableCell>
                <TableCell>{movie.duration}</TableCell>
                <TableCell>{movie.year}</TableCell>
                <TableCell>
                  <Button
                    variant="text"
                    color="primary"
                    size="small"
                    sx={{ mr: 1 }}
                    onClick={() => handleEdit(movie)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="text"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(movie.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog sx={{}} open={!!editMovie} onClose={() => setEditMovie(null)}>
        <DialogTitle className="text-2xl font-bold">Edit Movie</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 ,width: "500px" }}>
          {Object.keys(form).map((key) => (
            <TextField
              key={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              name={key}
              value={editMovie?.[key] || ""}
              onChange={handleChange}
              select={key === "type"}
            >
              {key === "type" && [
                <MenuItem key="Movie" value="Movie">
                  Movie
                </MenuItem>,
                <MenuItem key="TV Show" value="TV Show">
                  TV Show
                </MenuItem>,
              ]}
            </TextField>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditMovie(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdateMovie}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
