export const ENDPOINT_API = `https://steam-api.loshido.me/`
export const ENDPOINT_SECRET = `e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=`

// on réexporte depuis index; on pourra importer les fonctions de
// ce fichier index au lieu d'importer chaque fonction pour chaque fichier
export { fetchGames } from "./games"
export { fetchGame } from "./game"
export { fetchCategories } from "./categories"

// usages
/*
import { fetchCategories, fetchGame, fetchGames } from "@/lib/api"

const categories = await fetchCategories()
const game = await fetchGame(32)
const games = await fetchGames({...})
*/
