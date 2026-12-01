import { FlatList, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { fetchCategories } from "@/lib/api";
import { Link } from "expo-router";

export default function Index() {
	const [categories, setCategories] = useState<{ id: number, name: string }[]>([])

	useEffect(() => {
		fetchCategories().then(cats => cats && setCategories(cats))
	}, [])

	return <FlatList data={categories}
		keyExtractor={category => category.id.toString()}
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
		renderItem={({ item: category }) => <Link href="/categories"
			style={{
				padding: 24, flex: 1,
				backgroundColor: "#303649", borderRadius: 4
			}}>
			<Text style={{
				fontSize: 24, fontWeight: 400, color: "white",
				textAlign: "center"
			}}>
				{category.name}
			</Text>
		</Link>}>
	</FlatList>
}
