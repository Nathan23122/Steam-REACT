import Item from "@/components/categories/item";
import Search from "@/components/categories/search";
import Sort from "@/components/categories/sort";
import { fetchCategories } from "@/lib/api";
import { hashFromString } from "@/lib/couleurs";
import { useEffect, useMemo, useState } from "react";
import { FlatList, Text, View } from "react-native";

const ListeVide = <View style={{
	width: "100%",
	height: "100%",
	display: "flex",
	alignItems: "center",
	justifyContent: "center"
}}>
	<Text style={{
		fontSize: 24,
		color: "#FFF",
		fontWeight: 600,
		maxWidth: "90%",
		textAlign: "center"
	}}>
		Aucune catégorie ne corresponds à cette recherche
	</Text>
</View>


export default () => {
	const [categories, setCategories] = useState<{ id: number, name: string, hue: number }[]>([])
	const [sort, setSort] = useState<'asc' | 'desc'>('asc')
	const [search, setSearch] = useState<string | null>(null)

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

	const computed_categories = useMemo(() => {
		categories.sort((a,b) => a.name.localeCompare(b.name))
		if (sort === "desc") categories.reverse()

		return categories.filter(category => search === null || category.name.includes(search))
	}, [categories, sort, search])

	return <FlatList
		// style de la view
		style={{ flex: 1 }}
		numColumns={2}
		contentContainerStyle={{
			paddingVertical: 16,
			paddingHorizontal: 8,
			backgroundColor: "#1C202C",
			width: "100%",
			minHeight: "100%",

			display: "flex",
			gap: 8
		}}

		// style du header
		ListHeaderComponent={<>
			<Sort sort={sort} onPress={() => setSort(sort === 'asc' ? 'desc' : 'asc')} />
			<Search onInput={input => setSearch(input)} />
			<View style={{
				height: 24,
				width: "100%",
				position: "absolute",
				bottom: -24,
				// backgroundColor: "red",
				backgroundImage: "linear-gradient(0deg, #1C202C00 0%, #1C202CFA 75%)",
				left: 8
			}} />
		</>}
		ListHeaderComponentStyle={{
			display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 8,
			position: "sticky", top: 8,
			margin: -8,
			padding: 8,
			backgroundColor: "#1C202CFA",
			backdropFilter: "blur(4px)"
		}}
		// https://stackoverflow.com/questions/44638286/how-do-you-make-the-listheadercomponent-of-a-react-native-flatlist-sticky
		stickyHeaderIndices={[0]}

		// items
		data={computed_categories}
		keyExtractor={cat => cat.id.toString()}
		columnWrapperStyle={{
			gap: 8,
			flexWrap: "wrap"
		}}
		renderItem={({ item: category }) => <Item {...category} />}
		ListEmptyComponent={ListeVide}>
	</FlatList>
}
