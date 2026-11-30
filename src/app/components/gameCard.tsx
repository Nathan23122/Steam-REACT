import { Link } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";

export default function GameCard(arg1: any) {
	if(arg1.image==null){
		console.log("PTN");
	}
	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
    <View style={{backgroundColor:"red", justifyContent:"center", alignItems:"center" }}>
			<Image source={{ 
					uri: arg1.image }}
					style={{position:"absolute", width: "100%", height: "100%", backgroundColor:"light grey" }}
				/>
			<Text>{arg1.name}</Text>

		</View>
	</View>
}
