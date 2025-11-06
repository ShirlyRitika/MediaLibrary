import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddMedia() {
  const [form, setForm] = useState({
    title: "",
    type: "",
    director: "",
    budget: "",
    location: "",
    duration: "",
    year: "",
  });

  const navigate = useNavigate();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await axios.post("http://localhost:4000/api/media", form);
    navigate("/media"); // redirect after add
  }

  return (
    <div className="flex justify-center mt-12">
      <form
        onSubmit={handleSubmit}
        className="w-[500px] bg-white shadow-lg rounded-xl p-8 border"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Add New Favorite Media
        </h2>

        {Object.keys(form).map((field) => (
          <div className="mb-4" key={field}>
            <label className="block font-medium mb-1 capitalize">
              {field}
            </label>
            <input
              type="text"
              name={field}
              value={(form as any)[field]}
              onChange={handleChange}
              className="w-full border p-2 rounded outline-none"
            />
          </div>
        ))}

        <button
          type="submit"
          className="bg-green-600 text-white px-5 py-2 rounded w-full mt-4 font-semibold"
        >
          Save
        </button>
      </form>
    </div>
  );
}
