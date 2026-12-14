import Favori from "@/components/favoris/favori";
import Prefere from "@/components/favoris/prefere";
import { fetchGame, GameEntry } from "@/lib/api/game";
import { deleteFavoris, FavoriStore, getFavoris, subscribeFavoris } from "@/lib/favoris";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import ActivityIndicator from "@/components/ActivityIndicator";

export default () => {
	const [favoris, setFavoris] = useState<FavoriStore | null>(null)
	const [games, setGames] = useState<GameEntry[] | null>(null)

	useEffect(() => {
		let active = true
		let receivedUpdate = false
		const unsubscribe = subscribeFavoris(favs => {
			receivedUpdate = true
			setFavoris(favs)
		})

		getFavoris().then(favs => {
			if (active && !receivedUpdate) setFavoris(favs)
		})

		return () => {
			active = false
			unsubscribe()
		}
	}, [])

	const supprimerFavori = async (appid: number) => {
		await deleteFavoris(appid)
	}

	useEffect(() => {
		const games = favoris?.games !== undefined && favoris?.games.length !== 0
			? favoris.games
			: []

		let active = true
		Promise.all(games.map(fetchGame)).then(games => {
				if (active) setGames(games.filter(game => !!game))
			})

		return () => {
			active = false
		}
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
