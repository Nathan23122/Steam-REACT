import { fetchGame } from "@/lib/api"
import { GameEntry } from "@/lib/api/game"
import { useEffect, useMemo, useState } from "react"
import { ActivityIndicator, Image, Text, View } from "react-native"

interface Props {
	appid: number,
	name: string,
	image: string
}

export default ({ appid, name, image }: Props) => {
	return <View id={appid.toString()} style={{
		padding: 24,
		margin: 4,
		position: "relative",

		borderColor: "#FFF1",
		borderWidth: 1,
		borderRadius: 8,
		overflow: "hidden",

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
	</View>
}
