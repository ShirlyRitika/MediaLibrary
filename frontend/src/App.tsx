// import { useState } from "react";

// type MediaItem = {
//   id: number;
//   title: string;
//   type: string;
//   director: string;
//   budget: string;
//   location: string;
//   duration: string;
//   year: string;
// };

// export default function App() {
//   const [list, setList] = useState<MediaItem[]>([]);
//   const [form, setForm] = useState<Omit<MediaItem, "id">>({
//     title: "",
//     type: "",
//     director: "",
//     budget: "",
//     location: "",
//     duration: "",
//     year: "",
//   });

//   function handleSubmit() {
//     if (!form.title.trim()) return;

//     const newItem: MediaItem = {
//       id: Date.now(),
//       ...form,
//     };

//     setList((prev) => [...prev, newItem]);
//     setForm({
//       title: "",
//       type: "",
//       director: "",
//       budget: "",
//       location: "",
//       duration: "",
//       year: "",
//     });
//   }

//   function handleDelete(id: number) {
//     setList((prev) => prev.filter((x) => x.id !== id));
//   }

//   return (
//     <div className="p-8 max-w-5xl mx-auto">
//       <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
//         Favorite Movies & TV Shows
//       </h1>

//       {/* FORM */}
//       <div className="grid grid-cols-2 gap-4 bg-white p-6 shadow rounded mb-10">
//         <input className="border p-2" placeholder="Title"
//           value={form.title}
//           onChange={(e) => setForm({ ...form, title: e.target.value })} />

//         <select className="border p-2"
//           value={form.type}
//           onChange={(e) => setForm({ ...form, type: e.target.value })}>
//           <option value="">Select Type</option>
//           <option value="Movie">Movie</option>
//           <option value="TV Show">TV Show</option>
//         </select>

//         <input className="border p-2" placeholder="Director"
//           value={form.director}
//           onChange={(e) => setForm({ ...form, director: e.target.value })} />

//         <input className="border p-2" placeholder="Budget"
//           value={form.budget}
//           onChange={(e) => setForm({ ...form, budget: e.target.value })} />

//         <input className="border p-2" placeholder="Location"
//           value={form.location}
//           onChange={(e) => setForm({ ...form, location: e.target.value })} />

//         <input className="border p-2" placeholder="Duration"
//           value={form.duration}
//           onChange={(e) => setForm({ ...form, duration: e.target.value })} />

//         <input className="border p-2" placeholder="Year / Time"
//           value={form.year}
//           onChange={(e) => setForm({ ...form, year: e.target.value })} />

//         <button
//           onClick={handleSubmit}
//           className="col-span-2 bg-blue-600 text-white py-2 rounded font-semibold">
//           Add Entry
//         </button>
//       </div>

//       {/* TABLE */}
//       <table className="w-full border">
//         <thead>
//           <tr className="bg-gray-200 text-left">
//             <th className="p-2 border">Title</th>
//             <th className="p-2 border">Type</th>
//             <th className="p-2 border">Director</th>
//             <th className="p-2 border">Budget</th>
//             <th className="p-2 border">Location</th>
//             <th className="p-2 border">Duration</th>
//             <th className="p-2 border">Year/Time</th>
//             <th className="p-2 border">Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {list.map((item) => (
//             <tr key={item.id} className="border">
//               <td className="p-2 border">{item.title}</td>
//               <td className="p-2 border">{item.type}</td>
//               <td className="p-2 border">{item.director}</td>
//               <td className="p-2 border">{item.budget}</td>
//               <td className="p-2 border">{item.location}</td>
//               <td className="p-2 border">{item.duration}</td>
//               <td className="p-2 border">{item.year}</td>
//               <td className="p-2 border">
//                 <button
//                   onClick={() => handleDelete(item.id)}
//                   className="text-red-600 font-semibold">
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}

//           {list.length === 0 && (
//             <tr>
//               <td colSpan={8} className="text-center py-4 text-gray-500">
//                 No entries yet
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }
import { Routes, Route } from "react-router-dom";
import MediaList from "./pages/MediaList";
import AddMedia from "./pages/AddMedia";
import EditMedia from "./pages/EditMedia";
function App() {
  return (
    <Routes>
      <Route path="/" element={<MediaList />} />
      <Route path="/add" element={<AddMedia />} />
      <Route path="/edit/:id" element={<EditMedia />} />

    </Routes>
  );
}

export default App;

