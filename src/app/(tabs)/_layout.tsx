import Favoris from "@/components/icons/favoris";
import Games from "@/components/icons/games";
import Home from "@/components/icons/home";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default () => <SafeAreaView style={{ backgroundColor: "#1C202C", height: "100%" }}>
	<Tabs screenOptions={{
		tabBarActiveTintColor: "#FFF",
		tabBarInactiveTintColor: "#888",
		tabBarStyle: {
			borderColor: "#FFF0",
			backgroundColor: "#1C202C",
		},
		headerShown: false,
	}}>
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
		<Tabs.Screen
			name="games/[game]/index"
			options={{
				tabBarItemStyle: { display: "none" },
			}}
		/>
	</Tabs>
</SafeAreaView>
