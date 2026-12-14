import Favori from "@/components/favoris/favori";
import Prefere from "@/components/favoris/prefere";
import { fetchGame, GameEntry } from "@/lib/api/game";
import { deleteFavoris, FavoriStore, getFavoris } from "@/lib/favoris";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import ActivityIndicator from "@/components/ActivityIndicator";

export default () => {
	const [favoris, setFavoris] = useState<FavoriStore | null>(null)
	const [games, setGames] = useState<GameEntry[] | null>(null)

	useEffect(() => {
		getFavoris().then(favs => setFavoris(favs))
	}, [])

	const supprimerFavori = async (appid: number) => {
		const favorisMisAJour = await deleteFavoris(appid)
		setFavoris(favorisMisAJour)
	}

	useEffect(() => {
		const games = favoris?.games !== undefined && favoris?.games.length !== 0
			? favoris.games
			: []
			// : [2406770, 4080220, 1172470, 1091500]

		Promise.all(games.map(fetchGame))
			.then(games => setGames(games.filter(game => !!game)))
	}, [favoris])

	if (!games) return <ActivityIndicator/>

	return <FlatList data={games}
		style={{
			paddingVertical: 32,
			paddingHorizontal: 16,
			backgroundColor: "#1C202C",
			width: "100%",
			height: "100%",

			display: "flex",
			flex: 1,
			gap: 8
		}}

		ListHeaderComponent={<>
			<Text style={{ color: "white" }}>
				Jeu préféré
			</Text>

			<Link href={`/games/${ favoris?.prefere || 730 }`}>
				<Prefere appid={favoris?.prefere || 730} />
			</Link>

			<Text style={{ color: "white" }}>
				Jeux favoris
			</Text>
		</>}

		keyExtractor={item => item.appid.toString()}
		renderItem={({ item: { name, appid, images } }) => <Favori
			name={name}
			appid={appid}
			image={images.header}
			onDelete={supprimerFavori} />}
	/>
}
