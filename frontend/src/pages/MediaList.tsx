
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
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-6 text-gray-800 text-center">
        🎬 Favorite Media Library
      </h1>

      <div className="shadow-xl border rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-900 text-white text-lg">
              <th className="border p-3">Title</th>
              <th className="border p-3">Type</th>
              <th className="border p-3">Director</th>
              <th className="border p-3">Budget</th>
              <th className="border p-3">Location</th>
              <th className="border p-3">Duration</th>
              <th className="border p-3">Year</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white text-gray-800 text-[17px]">
            {items.map((m) => (
              <tr key={m.id} className="hover:bg-gray-100 transition-all">
                <td className="border p-3">{m.title}</td>
                <td className="border p-3">{m.type}</td>
                <td className="border p-3">{m.director}</td>
                <td className="border p-3">{m.budget}</td>
                <td className="border p-3">{m.location}</td>
                <td className="border p-3">{m.duration}</td>
                <td className="border p-3">{m.year}</td>
                <td className="border p-3 flex items-center gap-4">
                  <Link to={`/edit/${m.id}`} className="text-blue-700 font-bold">
                    Edit
                  </Link>

                  <button
                    className="text-red-700 font-bold"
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
      </div>

      <div className="flex justify-center mt-8">
        <Link
          to="/add"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-bold text-lg shadow-md"
        >
          + Add New Item
        </Link>
      </div>
    </div>
  );
}
