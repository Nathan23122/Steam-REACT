export const ENDPOINT_API = `https://steam-api.loshido.me/`
export const ENDPOINT_SECRET = `e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=`

// on réexporte depuis index; on pourra importer les fonctions de
// ce fichier index au lieu d'importer chaque fonction pour chaque fichier
export { fetchGames } from "./games"
