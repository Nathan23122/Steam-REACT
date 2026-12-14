import Favoris from "@/components/icons/favoris";
import Games from "@/components/icons/games";
import Home from "@/components/icons/home";
import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: "#FFF",
				tabBarInactiveTintColor: "#888",
				tabBarStyle: {
					borderColor: "#FFF0",
					backgroundColor: "#1C202C",
				},
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Accueil",
					tabBarIcon: ({ color, size }) => (
						<Home width={size - 4} height={size - 4} stroke={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="categories"
				options={{
					title: "Catégories",
					tabBarIcon: ({ color, size }) => (
						<Games width={size - 4} height={size - 4} stroke={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="favoris"
				options={{
					title: "Favoris",
					tabBarIcon: ({ color, size }) => (
						<Favoris width={size - 4} height={size - 4} stroke={color} />
					),
				}}
			/>
			<Tabs.Screen name="games" options={{ href: null }} />
		</Tabs>
	);
}
