import Favoris from "@/components/icons/favoris";
import Games from "@/components/icons/games";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
	return <SafeAreaView style={{ backgroundColor: "#1C202C" }}>
		<Tabs screenOptions={{
			tabBarActiveTintColor: "#FFF",
			tabBarInactiveTintColor: "#888",
			tabBarStyle: {
				borderColor: "#FFF0",
				backgroundColor: "#1C202C"
			},
		}}>
			<Tabs.Screen name="index" options={{
				title: "Accueil",
				headerShown: false
			}} />
			<Tabs.Screen name="categories" options={{
				tabBarIcon: ({ color, size }) =>
					<Games width={size} height={size} stroke={color} />,
				title: "Catégories",
				headerShown: false
			}} />
			<Tabs.Screen name="favoris" options={{
				tabBarIcon: ({ color, size }) =>
					<Favoris width={size} height={size} stroke={color} />,
				title: "Favoris",
				headerShown: false
			}} />
		</Tabs>
	</SafeAreaView>
}
