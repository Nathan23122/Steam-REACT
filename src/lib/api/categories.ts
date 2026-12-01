import { ENDPOINT_API, ENDPOINT_SECRET } from "./env"

type Category = {
	id: number,
	name: string
}
export async function fetchCategories(): Promise<Category[] | null> {
	const url = new URL('/categories', ENDPOINT_API)

	const res = await fetch(url, {
		headers: { Authorization: `Bearer ${ENDPOINT_SECRET}` }
	});

	// 401 -> pas autorisé
	// 502 -> problème côté steam
	if ([401, 502].includes(res.status)) return null

	return await res.json() satisfies Category[]
}
