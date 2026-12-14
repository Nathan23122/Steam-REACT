import { fetchGame } from "@/lib/api"
import { GameEntry } from "@/lib/api/game"
import { LinearGradient } from "expo-linear-gradient"
import { useEffect, useState } from "react"
import { ActivityIndicator, ImageBackground, Text } from "react-native"

interface Props {
	appid: number
}

export default ({ appid }: Props) => {
	const [game, setGame] = useState<null | GameEntry>(null)

	useEffect(() => {
		fetchGame(appid).then(game => setGame(game))
	}, [appid])

	if(!game) return <ActivityIndicator size="small" />

	return <ImageBackground
		source={{ uri: game.images.header }}
		imageStyle={{ width: 200 }}
		resizeMode="cover"
		style={{
			margin: 4,
			borderColor: "#FFF1",
			borderWidth: 1,
			borderRadius: 8,
			overflow: "hidden",
			backgroundColor: "#1C202C"
		}}>
		<LinearGradient
			colors={["#1C202C60", "#1C202C"]}
			start={{ x: 0, y: 0.5 }}
			end={{ x: 1, y: 0.5 }}
			style={{ padding: 16 }}>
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
		</LinearGradient>
	</ImageBackground>
}
