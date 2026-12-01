import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Image,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";

const API_URL = "https://steam-api.loshido.me";
const API_KEY = "e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=";

type Game = {
	appid: number;
	name: string;
	description: string | null;
	about: string | null;
	images: { header: string; screenshots: string[] };
	price: { final_formatted: string; discount_percent: number } | null;
	is_free: boolean;
	genres: string[];
	developers: string[];
	release_date: { date: string } | null;
};

export default () => {
	const { game } = useLocalSearchParams<{ game: string }>();
	const [data, setData] = useState<Game | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let cancelled = false;

		const load = async () => {
			setLoading(true);
			setError(null);
			try {
				const res = await fetch(`${API_URL}/games/${game}`, {
					headers: { Authorization: `Bearer ${API_KEY}` },
				});
				const json = await res.json();
				if (!res.ok) throw new Error(json.error ?? `Erreur ${res.status}`);
				if (!cancelled) setData(json);
			} catch (e) {
				if (!cancelled) setError((e as Error).message);
			} finally {
				if (!cancelled) setLoading(false);
			}
		};

		load();
		return () => {
			cancelled = true;
		};
	}, [game]);

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	if (error || !data) {
		return (
			<View style={styles.center}>
				<Text>{error ?? "Jeu introuvable"}</Text>
			</View>
		);
	}

	return (
		<ScrollView style={styles.container}>
			<View style={styles.header}>
				<Image
					source={{ uri: data.images.header }}
					style={StyleSheet.absoluteFill}
					resizeMode="cover"
				/>
				{/* Dégradé simulé : bandes blanches de plus en plus opaques */}
				<View style={StyleSheet.absoluteFill}>
					{Array.from({ length: 20 }).map((_, i) => (
						<View
							key={i}
							style={{ flex: 1, backgroundColor: "#fff", opacity: i / 19 }}
						/>
					))}
				</View>
			</View>

			<View style={styles.content}>
				<Text style={styles.title}>{data.name}</Text>

				<Text style={styles.meta}>
					{data.is_free ? "Gratuit" : data.price?.final_formatted ?? ""}
					{data.release_date ? `  •  ${data.release_date.date}` : ""}
				</Text>

				{data.genres.length > 0 && (
					<Text style={styles.meta}>{data.genres.join(", ")}</Text>
				)}

				<Text style={styles.description}>
					{data.description ?? "Aucune description disponible."}
				</Text>
			</View>
		</ScrollView>
	);
};

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#fff" },
	center: { flex: 1, justifyContent: "center", alignItems: "center" },
	header: { height: 220, backgroundColor: "#ccc" },
	content: { paddingHorizontal: 20, paddingBottom: 40, marginTop: -30 },
	title: { fontSize: 32, fontWeight: "900", marginBottom: 8 },
	meta: { fontSize: 13, color: "#666", marginBottom: 4 },
	description: { fontSize: 14, lineHeight: 20, marginTop: 12 },
});