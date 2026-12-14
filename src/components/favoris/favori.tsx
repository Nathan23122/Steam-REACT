import { Link } from "expo-router"
import { Image, Pressable, Text, View } from "react-native"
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
			padding: 24,
			paddingRight: 56,
			position: "relative",
			minHeight: 88,
			display: "flex",
			flexDirection: "row",
			alignContent: "center",
			alignItems: "center"
		}}>
		<Text style={{
			textTransform: "uppercase",
			fontSize: 18, fontWeight: 700, color: "#FFF"
		}}>
			{ name }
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
		<Image source={{ uri: image }}
			style={{
				position: "absolute", top: 0, left: 0,
				height: "100%",
				width: "200px",
				objectFit: "contain",
				zIndex: -30
			}} />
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
