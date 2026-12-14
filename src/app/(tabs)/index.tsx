import { fetchGame, type GameEntry } from "@/lib/api/game";
import { fetchGames } from "@/lib/api/games";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
	Image,
	Pressable,
	ScrollView,
	Text,
	View,
} from "react-native";
import ActivityIndicator from "@/components/ActivityIndicator";

export default function Index() {
	const [latestGame, setLatestGame] = useState<GameEntry | undefined | null>(undefined);

	const getLatestGame = async () => {
		const result = await fetchGames({ sort: "released", per_page: 25 });
		const appid = result?.games[0]?.appid;
		const game = appid ? await fetchGame(appid) : null;

		if (game) setLatestGame(game);
	};

	useEffect(() => {
		getLatestGame();
	}, []);

	if (latestGame === undefined) return <ActivityIndicator />;

	return <ScrollView style={{ flex: 1, backgroundColor: "#1C202C" }}
			contentContainerStyle={{ padding: 20, paddingTop: 40 }}>
		<Text style={{ color: "white", fontSize: 28, fontWeight: "700" }}>
			Bienvenue sur Vapeur !
		</Text>
		<Text style={{
			color: "#B7BDCC",
			fontSize: 15,
			marginTop: 8,
			marginBottom: 28,
		}}>
			Découvre les dernières sorties et retrouve tes jeux préférés.
		</Text>

		<Text style={{
			color: "white",
			fontSize: 20,
			fontWeight: "600",
			marginBottom: 12,
		}}>
			Dernier jeu sorti { latestGame && `(${ latestGame.release_date?.date })` }
		</Text>
		{
			latestGame !== undefined && latestGame !== null
				? <Link href={`/games/${latestGame.appid}`} asChild>
					<Pressable style={{
						overflow: "hidden",
						borderRadius: 12,
						backgroundColor: "#303649",
						marginBottom: 28,
					}}>
						<Image
							source={{ uri: latestGame.images.header }}
							style={{
								width: "100%", height: 180, resizeMode: "cover"
							}}
						/>
						<Text style={{
							color: "white", fontSize: 18,
							fontWeight: "600", padding: 12
						}}>
							{latestGame.name}
						</Text>
					</Pressable>
				</Link>
				: <Text style={{
					color: "#B7BDCC", marginBottom: 28
				}}>
					Impossible de charger le dernier jeu pour le moment.
				</Text>
		}

		<Text style={{
			color: "white",
			fontSize: 20,
			fontWeight: "600",
			marginBottom: 12,
		}}>
			Explorer
		</Text>
		<View style={{
			flexDirection: "row", gap: 12
		}}>
			<Link href="/categories" asChild>
				<Pressable style={{
					flex: 1,
					padding: 16,
					borderRadius: 10,
					backgroundColor: "#303649",
					alignItems: "center",
				}}>
					<Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
						Catégories
					</Text>
				</Pressable>
			</Link>
			<Link href="/favoris" asChild>
				<Pressable style={{
					flex: 1,
					padding: 16,
					borderRadius: 10,
					backgroundColor: "#303649",
					alignItems: "center",
				}}>
					<Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
						Favoris
					</Text>
				</Pressable>
			</Link>
		</View>
	</ScrollView>
}
