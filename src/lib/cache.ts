import { GameEntry } from "./api/game";
import { storage } from "./storage";

export const entryForGame = async (appid: number): Promise<GameEntry | null> => {
	const data = await storage.getItem(`game-${appid}`)
	if (!data) return null

	const payload = JSON.parse(data) as { expiration: number, game: GameEntry }
	return payload.expiration < Date.now() ? payload.game : null
}

export const setEntryForGame = async (appid: number, entry: GameEntry) => {
	const payload = {
		expiration: Date.now() + 1000 * 60 * 60 * 24,
		game: entry
	}

	await storage.setItem(`game-${appid}`, JSON.stringify(payload))
}
