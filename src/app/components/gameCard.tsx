import { Link } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator , FlatList} from "react-native";
import { useState, useEffect } from "react";
export default function GameCard({arg1}: any) {
	//console.log(arg1.image);
	/*const [image, setImage]=useState(null);

	async function charger_image(){
		
		const reponse = await fetch(`https://steam-api.loshido.me/games/0`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
        const data = await reponse.json();
        setImage(data.images);
    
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
					uri: arg1.image }}
					style={{position:"absolute", width: "100%", height: "100%", backgroundColor:"light grey" }}
				/>
			<Text style={{color:"white"}}>{arg1.name}</Text>

		</View>
	</View>
}
