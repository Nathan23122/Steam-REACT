import { useLocalSearchParams, useRouter } from "expo-router";
import { addFavoris, setPrefere } from "@/lib/favoris";
import { useEffect, useState } from "react";
import {
	ActivityIndicator,
	Image,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";

const API_URL = "https://steam-api.loshido.me";
const API_KEY = "e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=";

// L'API renvoie du texte HTML (ex : &quot;) : on le convertit en texte normal
const decodeHtml = (text: string) =>
	text
		.replace(/<br\s*\/?>/gi, "\n")
		.replace(/<[^>]+>/g, "")
		.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
		.replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
		.replace(/&quot;/g, '"')
		.replace(/&apos;/g, "'")
		.replace(/&nbsp;/g, " ")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&amp;/g, "&");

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
	const router = useRouter();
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
				{/* Dégradé */}
				<View
					style={[
						StyleSheet.absoluteFill,
						{ backgroundImage: "linear-gradient(180deg, #1C202C60, #1C202C)" },
					]}
				/>
				{/* Prix en badge en haut à droite de l'image */}
				<View style={styles.priceBadge}>
					<Text style={styles.priceText}>
						{data.is_free ? "Gratuit" : data.price?.final_formatted ?? "—"}
					</Text>
				</View>
			</View>

			<View style={styles.content}>
				<Text style={styles.title}>{data.name}</Text>

				<View style={styles.actions}>
					<Pressable
						accessibilityRole="button"
						onPress={async () => {
							await addFavoris(data.appid);
							router.push("/favoris");
						}}
						style={styles.actionButton}
					>
						<Text style={styles.actionText}>Ajouter aux favoris</Text>
					</Pressable>
					<Pressable
						accessibilityRole="button"
						onPress={async () => {
							await setPrefere(data.appid);
							router.push("/favoris");
						}}
						style={styles.actionButton}
					>
						<Text style={styles.actionText}>Mettre en préféré</Text>
					</Pressable>
				</View>

				{data.developers.length > 0 && (
					<Text style={styles.developer}>{data.developers.join(", ")}</Text>
				)}

				{/* TODO : système de catégories (à remplir par quelqu'un d'autre) */}
				<View style={styles.pills} />

				{data.release_date && (
					<Text style={styles.meta}>Sortie : {data.release_date.date}</Text>
				)}

				{/* Description dans un encadré */}
				<View style={styles.card}>
					<Text style={styles.cardTitle}>Description</Text>
					<Text style={styles.description}>
						{data.description ? decodeHtml(data.description) : "Aucune description disponible."}
					</Text>
				</View>
			</View>
		</ScrollView>
	);
};

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#1C202C" },
	center: { flex: 1, justifyContent: "center", alignItems: "center" },
	header: { height: 260, backgroundColor: "#1C202C" },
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
	title: { fontSize: 34, fontWeight: "900", color: "#ffffff" },
	actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 16 },
	actionButton: {
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 999,
		backgroundColor: "#34415B",
	},
	actionText: { color: "#ffffff", fontWeight: "700", fontSize: 13 },
	developer: { fontSize: 13, color: "#ffffff", marginTop: 4 },
	pills: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 },
	pill: {
		backgroundColor: "#eee",
		paddingHorizontal: 12,
		paddingVertical: 5,
		borderRadius: 999,
	},
	pillText: { fontSize: 12, color: "#ffffff" },
	meta: { fontSize: 13, color: "#ffffff", marginTop: 12 },
	card: {
		marginTop: 20,
		padding: 16,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: "#ffffff",
	},
	cardTitle: { fontSize: 15, fontWeight: "700", marginBottom: 6, color: "#ffffff" },
	description: { fontSize: 14, lineHeight: 20, color: "#ffffff" },
});