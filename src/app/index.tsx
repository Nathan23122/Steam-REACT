import { Link, router } from "expo-router";
import { Text, View, StyleSheet, Image, Pressable } from "react-native";

export default function Index() {
	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
		<Text>
			Page d'accueil qui présente l'application avec une animation pour accéder aux catégories
		</Text>
		<Text>
			`/categories` affiche toutes les catégories
		</Text>
		<Text>
			`/categories/[category]` affiche tous les jeux d'une catégorie
		</Text>
		<Text>
			`/games/[game]` affiche un jeu particulier
		</Text>

		<Pressable onPress={()=>router.push('categories/6214')}>
			<Text>oiseaux</Text>
		</Pressable>
	</View>
}
