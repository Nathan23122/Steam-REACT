import Favoris from "@/components/icons/favoris";
import Games from "@/components/icons/games";
import Home from "@/components/icons/home";
import { Stack, Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
	return <SafeAreaView style={{ backgroundColor: "#1C202C", height: "100%" }}>
		<Stack screenOptions={{ headerShown: false }} >
			<Tabs screenOptions={{
				tabBarActiveTintColor: "#FFF",
				tabBarInactiveTintColor: "#888",
				tabBarStyle: {
					borderColor: "#FFF0",
					backgroundColor: "#1C202C"
				},
			}}>
				<Tabs.Screen name="index" options={{
					tabBarIcon: ({ color, size }) =>
						<Home width={size - 4} height={size - 4} stroke={color} />,
					title: "Accueil",
					headerShown: false
				}} />
				<Tabs.Screen name="categories" options={{
					tabBarIcon: ({ color, size }) =>
						<Games width={size - 4} height={size - 4} stroke={color} />,
					title: "Catégories",
					headerShown: false
				}} />
				<Tabs.Screen name="favoris" options={{
					tabBarIcon: ({ color, size }) =>
						<Favoris width={size - 4} height={size - 4} stroke={color} />,
					title: "Favoris",
					headerShown: false
				}} />
			</Tabs>
		</Stack>
	</SafeAreaView>
}
