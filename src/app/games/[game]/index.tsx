import { ActivityIndicator, FlatList, Image, ScrollView, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { fetchGame } from "@/lib/api";
import { Link, useLocalSearchParams } from "expo-router";

export default () => {
	const { game: game_id } = useLocalSearchParams()
	const [game, setGame] = useState<Awaited<ReturnType<typeof fetchGame>>>(null)

	const update = async () => {
		const id = typeof game_id == "string" ? parseInt(game_id) : NaN
		if(id <= 0) return
		const data = await fetchGame(id)

		if(!data) return
		setGame(data)
	}

	useEffect(() => {
		update()
	}, [game_id])

	if(!game) return <ActivityIndicator/>

	return <ScrollView style={{
		flex: 1,
		paddingVertical: 32,
		paddingHorizontal: 16,
		backgroundColor: "#1C202C",
	}}>
		<Text style={{ fontSize: 64, fontWeight: 700, color: "white" }}>
			{ game.name }
		</Text>
		<Text style={{ fontSize: 24, fontWeight: 400, color: "white" }}>
			{ game.description }
		</Text>

		<Text style={{ color: "white" }}>
			{  JSON.stringify(game, undefined, 4) }
		</Text>
	</ScrollView>
}
