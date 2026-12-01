import { ENDPOINT_API, ENDPOINT_SECRET } from "./env"
// ? -> le champ est facultatif
interface FetchGamesParams {
	search?: string,
	category?: string,
	max_price?: number,
	sort?: `reviews` | `name` | `released` | `price_asc` | `price_desc`,
	page?: number,
	per_page?: number
}

export type GamesEntry = {
	page: number,
	per_page: number,
	games: {
		appid: number,
		name: string,
		image: string
	}[]
}

export async function fetchGames(params?: FetchGamesParams): Promise<GamesEntry | null> {
	const url = new URL('/games', ENDPOINT_API)
	if (params) {
		if(params.category) url.searchParams.set('category', params.category)
		if(params.max_price) url.searchParams.set('max_price', params.max_price.toString())
		if(params.page) url.searchParams.set('page', params.page.toString())
		if(params.per_page) url.searchParams.set('per_page', params.per_page.toString())
		if(params.search) url.searchParams.set('search', params.search)
		if(params.sort) url.searchParams.set('sort', params.sort)
	}

	const res = await fetch(url, {
		headers: { Authorization: `Bearer ${ENDPOINT_SECRET}` }
	});

	// 400 -> paramètre invalide
	// 401 -> pas autorisé
	// 502 -> problème côté steam
	if ([400, 401, 502].includes(res.status)) return null

	return await res.json() satisfies {
		page: number,
		per_page: number,
		games: {
			appid: number,
			name: string,
			image: string
		}[]
	}
}
