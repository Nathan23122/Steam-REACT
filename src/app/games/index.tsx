import { FlatList, Image, Text, View } from "react-native";
import { useEffect, useMemo, useState } from "react";
import { fetchGames } from "@/lib/api";
import type { Game } from "@/lib/api/games";
import { Link } from "expo-router";

export default function Index() {
	const [page, setPage] = useState(1)
	const [games, setGames] = useState<Record<number, Game[]>>({})

	const update = async () => {
		const data = await fetchGames({ page, per_page: 64 })
		console.info(`fetchGames({ page: ${page} })`)

		if (!data) return
		games[page] = data.games

		setGames(games)
	}

	useEffect(() => {
		update()
	}, [page])

	const flat_games = useMemo(() => Object.values(games).flat(), [games])

	return <FlatList data={flat_games}
		refreshing={true}
		onRefresh={() => update()}
		onEndReached={() => setPage(page + 1)}
		onEndReachedThreshold={0.5}

		keyExtractor={game => game.appid.toString()}
		style={{ flex: 1 }}
		numColumns={2}
		columnWrapperStyle={{
			alignItems: "center",
			gap: 8
		}}
		contentContainerStyle={{
			paddingVertical: 32,
			paddingHorizontal: 16,
			backgroundColor: "#1C202C",
			width: "100%",

			display: "flex",
			gap: 8
		}}
		renderItem={({ item: game }) => <Link
			href={`/games/${ game.appid }`}
			style={{
				padding: 24, flex: 1,
				height: 128,
				display: "flex",
				gap: 16,
				flexDirection: "row",
				alignItems: "center",
				backgroundColor: "#303649", borderRadius: 4
			}}>
			<Image source={{ uri: game.image }} width={24} height={24}
				style={{
					zIndex: 1,
					marginVertical: -24,
					marginLeft: -24,
					width: 128,
					height: 128
				}} />
			<Text style={{
				fontSize: 24, fontWeight: 400, color: "white", zIndex: 5
			}}>
				{game.name}
			</Text>
		</Link>}>
	</FlatList>
}
