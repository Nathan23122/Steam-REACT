import { storage } from "./storage"

const FAVORI_STORAGE_KEY = 'favoris'

export interface FavoriStore {
	// liste des jeux favoris
	games: number[],

	// jeu préféré
	prefere?: number
}

type FavoriListener = (favoris: FavoriStore) => void
const listeners = new Set<FavoriListener>()

export const subscribeFavoris = (listener: FavoriListener) => {
	listeners.add(listener)
	return () => listeners.delete(listener)
}

export const getFavoris = async (): Promise<FavoriStore> => {
	const data = await storage.getItem(FAVORI_STORAGE_KEY)
	if (!data) return {
		games: [],
		prefere: undefined
	}
	const parsed = JSON.parse(data) as { games: unknown, prefere: unknown }
	return parsed as FavoriStore
}

export const updateFavoris = async (callback: (favoris: FavoriStore) => FavoriStore | Promise<FavoriStore>): Promise<FavoriStore> => {
	const favoris = await getFavoris()
	const updated = await callback(favoris)

	await storage.setItem(FAVORI_STORAGE_KEY, JSON.stringify(updated))
	listeners.forEach(listener => listener(updated))

	return updated
}

export const addFavoris = async (appid: number) => updateFavoris(favoris => {
	if (favoris.games.includes(appid)) return favoris
	favoris.games.push(appid)
	return favoris
})

export const deleteFavoris = async (appid: number) => updateFavoris(favoris => ({
	...favoris,
	games: favoris.games.filter(id => id !== appid)
}))

export const setPrefere = async (appid: number) => updateFavoris(favoris => {
	favoris.prefere = appid
	return favoris
})

export const deletePrefere = async () => updateFavoris(favoris => {
	favoris.prefere = undefined
	return favoris
})
