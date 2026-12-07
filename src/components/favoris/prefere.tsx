import { fetchGame } from "@/lib/api"
import { GameEntry } from "@/lib/api/game"
import { useEffect, useMemo, useState } from "react"
import { ActivityIndicator, Image, Text, View } from "react-native"

interface Props {
	appid: number
}

export default ({ appid }: Props) => {
	const [game, setGame] = useState<null | GameEntry>(null)

	useEffect(() => {
		fetchGame(appid).then(game => setGame(game))
	}, [appid])

	if(!game) return <ActivityIndicator size="small" />

	return <View style={{
		padding: 16,
		margin: 4,
		position: "relative",

		borderColor: "#FFF1",
		borderWidth: 1,
		borderRadius: 8,
		overflow: "hidden",

		display: "flex"
	}}>
		<Text style={{
			textTransform: "uppercase", marginBottom: 8,
			fontSize: 24, fontWeight: 700, color: "#FFF"
		}}>
			{ game.name }
		</Text>
		<Text numberOfLines={3} style={{
			fontSize: 16, fontWeight: 400, color: "#FFF6",

		}}>
			{ game.description }
		</Text>
		<View style={{
			height: "100%",
			width: "200px",
			position: "absolute",
			top: 0, left: 0,
			zIndex: -15,
			backgroundColor: "#1C202C40",
			backgroundImage: "linear-gradient(90deg, #1C202C60, #1C202C)"
		}} />
		<Image source={{ uri: game.images.header }}
			style={{
				position: "absolute", top: 0, left: 0,
				height: "100%",
				width: "200px",
				objectFit: "contain",
				zIndex: -30
			}} />
	</View>
}
