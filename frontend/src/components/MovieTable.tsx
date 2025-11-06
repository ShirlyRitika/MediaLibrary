import type { Movie } from "../types/movie";

interface Props {
  movies: Movie[];
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
}

export default function MovieTable({ movies, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden mt-4">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Type</th>
            <th className="p-3 text-left">Director</th>
            <th className="p-3 text-left">Budget</th>
            <th className="p-3 text-left">Location</th>
            <th className="p-3 text-left">Duration</th>
            <th className="p-3 text-left">Year</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie) => (
            <tr key={movie.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{movie.title}</td>
              <td className="p-3">{movie.type}</td>
              <td className="p-3">{movie.director}</td>
              <td className="p-3">{movie.budget}</td>
              <td className="p-3">{movie.location}</td>
              <td className="p-3">{movie.duration}</td>
              <td className="p-3">{movie.year}</td>
              <td className="p-3 flex gap-2">
                <button onClick={() => onEdit(movie)} className="text-blue-600 hover:underline">
                  Edit
                </button>
                <button
                  onClick={() => movie.id && onDelete(movie.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
