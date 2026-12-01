import { Link } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator , FlatList} from "react-native";
import { useState, useEffect } from "react";
export default function GameCard({arg1}: any) {
	//console.log(arg1.image);
	const [image, setImage]=useState(null);
	console.log(arg1.category+ arg1.name);

	/*async function charger_image(){
		
		const reponse = await fetch(`https://steam-api.loshido.me/games/${arg1.appid}`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
        const data = await reponse.json();
        setImage(data);
    
	}

	useEffect(() => {
		charger_image();
      }, []);
    
      if(!image ){
        return (<ActivityIndicator/>);
      }*/
	

	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
    <View style={{backgroundColor:"red", justifyContent:"center", alignItems:"center", width:140, height:160 }}>
			<Image source={{ 
					uri: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${arg1.appid}/capsule_616x353.jpg` }}
					style={{position:"absolute", width: "100%", height: "100%", backgroundColor:"light grey" }}
				/>
			<Text style={{color:"white"}}>{arg1.name}</Text>

		</View>
	</View>
}
