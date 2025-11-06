import { create } from "zustand"

export type MediaItem = {
  id: string
  title: string
  image: string
}

type FavState = {
  favorites: MediaItem[]
  addFavorite: (item: MediaItem) => void
  removeFavorite: (id: string) => void
}

export const useFavorites = create<FavState>((set) => ({
  favorites: [],

  addFavorite: (item:any) =>
    set((state:any) => ({
      favorites: [...state.favorites, item],
    })),

  removeFavorite: (id:any) =>
    set((state:any) => ({
      favorites: state.favorites.filter((f:any) => f.id !== id),
    })),
}))
