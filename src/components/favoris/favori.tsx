import { Link } from "expo-router"
import { LinearGradient } from "expo-linear-gradient"
import { ImageBackground, Pressable, Text, View } from "react-native"
import Cross from "../icons/cross"

interface Props {
	appid: number,
	name: string,
	image: string,
	onDelete: (appid: number) => void
}

export default ({ appid, name, image, onDelete }: Props) => <View style={{
		margin: 4,
		position: "relative",
		borderColor: "#FFF1",
		borderWidth: 1,
		borderRadius: 8,
		overflow: "hidden"
	}}>
	<Link id={appid.toString()}
		href={`/games/${ appid }`}
		style={{
			padding: 0,
			minHeight: 88,
			width: "100%"
		}}>
		<ImageBackground
			source={{ uri: image }}
			imageStyle={{ width: "40%" }}
			resizeMode="cover"
			style={{ minHeight: 88, width: "100%", backgroundColor: "#1C202C" }}>
			<LinearGradient
				colors={["#1C202C60", "#1C202C"]}
				start={{ x: 0, y: 0.5 }}
				end={{ x: 0.4, y: 0.5 }}
				style={{ minHeight: 88, padding: 24, paddingRight: 56, justifyContent: "center" }}>
				<Text style={{
					textTransform: "uppercase",
					fontSize: 18, fontWeight: 700, color: "#FFF"
				}}>
					{ name }
				</Text>
			</LinearGradient>
		</ImageBackground>
	</Link>
	<Pressable
		onPress={() => onDelete(appid)}
		style={{
			position: "absolute",
			top: 12,
			right: 12,
			width: 36,
			height: 36,
			borderRadius: 18,
			backgroundColor: "#FFFFFF20",
			alignItems: "center",
			justifyContent: "center",
			padding: 8
		}}>
		<Cross stroke="#FFF" strokeWidth={4} />
	</Pressable>
</View>
