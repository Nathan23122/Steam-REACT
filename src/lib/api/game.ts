import { ENDPOINT_API, ENDPOINT_SECRET } from "./env"

export type GameEntry = {
	appid: number,
	name: string,
	kind: string,
	is_free: boolean,
	description?: string,
	about?: string,
	images: {
		header: string,
		capsule?: string,
		screenshots: string[]
	},
	price?: {
		currency: string,
		initial: number,
		final: number,
		discount_percent: number,
		final_formatted: string
	},
	genres: string[],
	categories: string[],
	developers: string[],
	publishers: string[],
	release_date?: {
		coming_soon: boolean,
		date: string
	}
	metacritic_score?: number
	platforms?: {
		windows: boolean,
		mac: boolean,
		linux: boolean
	},
	popularity: {
		current_players?: number,
		recommendations?: number
	}
}

export async function fetchGame(id: number): Promise<GameEntry | null> {
	const url = new URL('/games/' + id, ENDPOINT_API)

	const res = await fetch(url, {
		headers: { Authorization: `Bearer ${ENDPOINT_SECRET}` }
	});

	// 401 -> pas autorisé
	// 404 -> introuvable
	// 502 -> problème côté steam
	if ([401, 404, 502].includes(res.status)) return null

	return await res.json() satisfies GameEntry
}
