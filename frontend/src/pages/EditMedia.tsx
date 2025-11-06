import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MediaList() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    axios.get("http://localhost:4000/api/media").then((res) => {
      setItems(res.data);
    });
  }, []);

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-purple-700">
          🎬 Favorite Media List
        </h1>

        <table className="w-full border-collapse rounded-lg overflow-hidden shadow-lg text-center">
          <thead>
            <tr className="bg-purple-500 text-white text-lg">
              <th className="p-3">Title</th>
              <th className="p-3">Type</th>
              <th className="p-3">Director</th>
              <th className="p-3">Budget</th>
              <th className="p-3">Location</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Year</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((m) => (
              <tr
                key={m.id}
                className="odd:bg-gray-50 even:bg-gray-200 text-gray-800 hover:bg-yellow-200 transition-all"
              >
                <td className="p-3 font-medium">{m.title}</td>
                <td className="p-3">{m.type}</td>
                <td className="p-3">{m.director}</td>
                <td className="p-3">{m.budget}</td>
                <td className="p-3">{m.location}</td>
                <td className="p-3">{m.duration}</td>
                <td className="p-3">{m.year}</td>

                <td className="p-3 flex justify-center gap-4">
                  <Link to={`/edit/${m.id}`} className="text-blue-600 underline">
                    Edit
                  </Link>

                  <button
                    className="text-red-600 underline"
                    onClick={async () => {
                      await axios.delete(`http://localhost:4000/api/media/${m.id}`);
                      setItems(items.filter((x) => x.id !== m.id));
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-4 text-center">
          <Link to="/add" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-green-700">
            Add New Item
          </Link>
        </div>
      </div>
    </div>
  );
}
