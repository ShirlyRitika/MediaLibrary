import { useState, useEffect } from "react";
import type { Movie } from "../types/movie";

interface Props {
  onSubmit: (movie: Movie) => void;
  editMovie?: Movie | null;
}

export default function MovieForm({ onSubmit, editMovie }: Props) {
  const [formData, setFormData] = useState<Movie>({
    title: "",
    type: "Movie",
    director: "",
    budget: "",
    location: "",
    duration: "",
    year: "",
  });

  useEffect(() => {
    if (editMovie) setFormData(editMovie);
  }, [editMovie]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      title: "",
      type: "Movie",
      director: "",
      budget: "",
      location: "",
      duration: "",
      year: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-xl shadow-md space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} className="border p-2 rounded" required />
        <select name="type" value={formData.type} onChange={handleChange} className="border p-2 rounded">
          <option>Movie</option>
          <option>TV Show</option>
        </select>
        <input name="director" placeholder="Director" value={formData.director} onChange={handleChange} className="border p-2 rounded" />
        <input name="budget" placeholder="Budget" value={formData.budget} onChange={handleChange} className="border p-2 rounded" />
        <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="border p-2 rounded" />
        <input name="duration" placeholder="Duration" value={formData.duration} onChange={handleChange} className="border p-2 rounded" />
        <input name="year" placeholder="Year" value={formData.year} onChange={handleChange} className="border p-2 rounded" />
      </div>
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        {editMovie ? "Update" : "Add"} Entry
      </button>
    </form>
  );
}
