import { Link } from "expo-router";
import { Text } from "react-native";

interface CategoryProps {
	id: number;
    name: string;
    hue: number;
}

export default ({ id, name, hue }: CategoryProps) => <Link
	href={`/categories/${ id }`}
	style={{
		paddingVertical: 48,
		padding: 24, flex: 1,
		gap: 16,
		backgroundColor: `hsl(${hue}, 50%, 15%)`,
		borderRadius: 4,
		backgroundImage: [{
			type: "linear-gradient",
			direction: `${ Math.floor(hue / 25) }deg`,
			colorStops: [
				{ color: `hsl(${hue}, 50%, 5%)` },
				{ color: `hsl(${hue}, 50%, 20%)` }
			]
		}]
	}}>
	<Text numberOfLines={1} ellipsizeMode="head" style={{
		fontSize: 20, fontWeight: 900, color: `hsl(${ hue }, 50%, 60%)`,
		textAlign: "center", textOverflow: "ellipsis",
	}}>
		{name}
	</Text>
</Link>
