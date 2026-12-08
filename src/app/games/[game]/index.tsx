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
				{/* dégradé */}
				<View style={StyleSheet.absoluteFill}>
					{Array.from({ length: 20 }).map((_, i) => (
						<View
							key={i}
							style={{ flex: 1, backgroundColor: "#fff", opacity: i / 19 }}
						/>
					))}
				</View>
				{/* prix en haut à droite de l'image */}
				<View style={styles.priceBadge}>
					<Text style={styles.priceText}>
						{data.is_free ? "Gratuit" : data.price?.final_formatted ?? "—"}
					</Text>
				</View>
			</View>

			<View style={styles.content}>
				<Text style={styles.title}>{data.name}</Text>

				{data.developers.length > 0 && (
					<Text style={styles.developer}>{data.developers.join(", ")}</Text>
				)}

				{/* système de catégories (j'ai pas encore fait ça) */}
				<View style={styles.pills} />

				{data.release_date && (
					<Text style={styles.meta}>Sortie : {data.release_date.date}</Text>
				)}

				{/* description  */}
				<View style={styles.card}>
					<Text style={styles.cardTitle}>Description</Text>
					<Text style={styles.description}>
						{data.description ?? "Aucune description disponible."}
					</Text>
				</View>
			</View>
		</ScrollView>
	);
};

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#fff" },
	center: { flex: 1, justifyContent: "center", alignItems: "center" },
	header: { height: 260, backgroundColor: "#ccc" },
	priceBadge: {
		position: "absolute",
		top: 16,
		right: 16,
		backgroundColor: "#111",
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 999,
	},
	priceText: { color: "#fff", fontWeight: "700", fontSize: 13 },
	content: { paddingHorizontal: 20, paddingBottom: 40, marginTop: -40 },
	title: { fontSize: 34, fontWeight: "900" },
	developer: { fontSize: 13, color: "#666", marginTop: 4 },
	pills: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
	pill: {
		backgroundColor: "#eee",
		paddingHorizontal: 12,
		paddingVertical: 5,
		borderRadius: 999,
	},
	pillText: { fontSize: 12, color: "#333" },
	meta: { fontSize: 13, color: "#666", marginTop: 12 },
	card: {
		marginTop: 20,
		padding: 16,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: "#e3e3e3",
	},
	cardTitle: { fontSize: 15, fontWeight: "700", marginBottom: 6 },
	description: { fontSize: 14, lineHeight: 20 },
});
