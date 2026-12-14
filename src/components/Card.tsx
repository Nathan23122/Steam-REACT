import { Link, LinkProps } from "expo-router";
import type { ReactNode } from "react";
import { Text, View } from "react-native";

type Props = {
	icon?: ReactNode,
	title: string,
	description?: string
} & LinkProps
export default ({ href, icon, title, description }: Props) => {
	return <Link
		href={href}
		style={{
			width: "100%",
			padding: 16,
			borderRadius: 8,

			display: "flex",
			flexDirection: "row",
			gap: 16,
			alignItems: "flex-start",
			justifyContent: "center",

			// borderWidth: 2,
			// borderColor: "white",
			backgroundColor: "#303649"
		}}>
		{icon}
		<View style={{
			display: "flex",
			flex: 1,
			gap: 2,
			justifyContent: "center",
		}}>
			<Text style={{ fontSize: 24, fontWeight: 500, color: "white" }}>
				{ title }
			</Text>
			<Text style={{ fontSize: 14, fontWeight: 300, color: "white", maxWidth: 200  }}>
				{ description }
			</Text>
		</View>
	</Link>
}
