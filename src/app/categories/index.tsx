import { fetchCategories } from "@/lib/api";
import { hashFromString } from "@/lib/couleurs";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";

export default () => {
	const [categories, setCategories] = useState<{ id: number, name: string, hue: number }[]>([])

	const update = async () => {
		const cats = await fetchCategories()

		if (!cats) return
		setCategories(cats.map(cat => ({
			...cat,
			hue: hashFromString(cat.name)
		})))
	}

	useEffect(() => {
		update()
	}, [])

	// todo ajouter action pour trier par ordre alphabetique
	return <FlatList data={categories}
		keyExtractor={cat => cat.id.toString()}
		style={{ flex: 1 }}
		numColumns={2}
		columnWrapperStyle={{
			gap: 8,
			flexWrap: "wrap"
		}}
		contentContainerStyle={{
			paddingVertical: 32,
			paddingHorizontal: 16,
			backgroundColor: "#1C202C",
			width: "100%",

			display: "flex",
			gap: 8
		}}
		renderItem={({ item: category }) => <Link
			href={`/categories/${ category.id }`}
			style={{
				paddingVertical: 48,
				padding: 24, flex: 1,
				gap: 16,
				backgroundColor: `hsl(${category.hue}, 50%, 15%)`, borderRadius: 4,
				backgroundImage: [{
					type: "linear-gradient",
					colorStops: [
						{ color: `hsl(${category.hue}, 50%, 5%)` },
						{ color: `hsl(${category.hue}, 50%, 20%)` }
					]
				}]
			}}>
			<Text numberOfLines={1} ellipsizeMode="head" style={{
				fontSize: 24, fontWeight: 900, color: `hsl(${ category.hue }, 50%, 60%)`,
				textAlign: "center", textOverflow: "ellipsis"
			}}>
				{category.name}
			</Text>
		</Link>}>
	</FlatList>
}
