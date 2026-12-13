import { Text, View } from "react-native";
import Card from "@/components/Card";
import Games from "@/components/icons/games";
import Game from "@/components/icons/game";
import Search from "@/components/icons/search";
import Random from "@/components/icons/random";

export default function Index() {
	return <View style={{
		flex: 1,
		paddingVertical: 32,
		paddingHorizontal: 16,
		backgroundColor: "#1C202C",
		backgroundImage: "linear-gradient(12deg, #1C202C60 33%, #FFFFFF20)"
	}}>
		<Text style={{ fontSize: 64, fontWeight: 700, color: "white" }}>
			Vapeur
		</Text>
		<Text style={{ fontSize: 24, fontWeight: 400, color: "white" }}>
			Bienvenue sur vapeur, ça ne gaz pas aujourd'hui ? :'(
		</Text>
		<View style={{
			display: "flex",
			gap: 8,
			flexDirection: "column",
			flexWrap: "wrap",
			marginTop: 16,
			height: "100%",
		}}>
			<Card
				href="/categories"
				icon={<Games stroke={"white"} width={48} height={48}/>}
				title="Catégories"
				description="Commence par le haut pour trouver précisément ton prochain jeu!"/>
			<Card
				href="/"
				icon={<Game stroke={"white"} width={48} height={48}/>}
				title="Jeux"
				description="Scroll sur les pages de jeux une par une."/>
			<Card
				href="/"
				icon={<Search stroke={"white"} width={48} height={48}/>}
				title="Recherche"
				description="Trouve ton jeu en oneshot."/>
			<Card
				href="/"
				icon={<Random stroke={"white"} width={48} height={48}/>}
				title="SteamMaster"
				description="TODO Trouve les meilleures pages Steam disponibles."/>
		</View>
	</View>
}
