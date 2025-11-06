import { useFavorites } from "../store/favorites"

export default function Movies() {
  const addFavorite = useFavorites((s:any) => s.addFavorite)

  const items = [
    { id: "1", title: "Iron Man", image: "https://picsum.photos/200?1" },
    { id: "2", title: "Avatar", image: "https://picsum.photos/200?2" },
    { id: "3", title: "Inception", image: "https://picsum.photos/200?3" },
  ]

  return (
    <div className="grid grid-cols-3 gap-5 p-6">
      {items.map((m) => (
        <div key={m.id} className="border rounded p-3">
          <img alt=''src={m.image} className="w-full rounded" />
          <h2 className="text-lg font-bold mt-2">{m.title}</h2>
          <button
            className="bg-blue-600 text-white px-3 py-1 mt-3 rounded"
            onClick={() => addFavorite(m)}
          >
            Add to Favorites
          </button>
        </div>
      ))}
    </div>
  )
}
