import { useFavorites } from "../store/favorites"

export default function Favorites() {
  const favorites = useFavorites((s:any) => s.favorites)
  const removeFavorite = useFavorites((s:any) => s.removeFavorite)

  if (favorites.length === 0)
    return <h1 className="p-6 text-xl">No favorites yet.</h1>

  return (
    <div className="grid grid-cols-3 gap-5 p-6">
      {favorites.map((m:any) => (
        <div key={m.id} className="border rounded p-3">
          <img alt="" src={m.image} className="w-full rounded" />
          <h2 className="text-lg font-bold mt-2">{m.title}</h2>
          <button
            className="bg-red-600 text-white px-3 py-1 mt-3 rounded"
            onClick={() => removeFavorite(m.id)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}
