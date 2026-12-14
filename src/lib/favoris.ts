import { storage } from "./storage"

const FAVORI_STORAGE_KEY = 'favoris'

export interface FavoriStore {
	// liste des jeux favoris
	games: Set<number>,

	// jeu préféré
	prefere?: number
}

export const getFavoris = async (): Promise<FavoriStore> => {
	const data = await storage.getItem(FAVORI_STORAGE_KEY)
	if (!data) return {
		games: new Set(),
		prefere: undefined
	}
	return JSON.parse(data) as FavoriStore
}

export const updateFavoris = async (callback: (favoris: FavoriStore) => FavoriStore | Promise<FavoriStore>): Promise<FavoriStore> => {
	const favoris = await getFavoris()
	const updated = await callback(favoris)
	await storage.setItem(FAVORI_STORAGE_KEY, JSON.stringify(updated))

	return updated
}

export const addFavoris = async (appid: number) => updateFavoris(favoris => {
	favoris.games.add(appid)
	return favoris
})

export const deleteFavoris = async (appid: number) => updateFavoris(favoris => {
	favoris.games.delete(appid)
	return favoris
})

export const setPrefere = async (appid: number) => updateFavoris(favoris => {
	favoris.prefere = appid
	return favoris
})

export const deletePrefere = async () => updateFavoris(favoris => {
	favoris.prefere = undefined
	return favoris
})
