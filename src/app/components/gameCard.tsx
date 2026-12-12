import { Link } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator , FlatList, Pressable} from "react-native";
import { useState, useEffect } from "react";
export default function GameCard({arg1}: any) {
	//console.log(arg1.image);
	const [image, setImage]=useState(null);
	//console.log(arg1.category+ arg1.name);

	async function charger_image(){
		const reponse = await fetch(`https://steam-api.loshido.me/games/${arg1.appid}`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
		const data = await reponse.json();
        setImage(data.images.header);
    
	}

	useEffect(() => {
		charger_image();
      }, []);
    
      if(!image ){
        return (<ActivityIndicator/>);
      }
	

	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
	
    <View style={{justifyContent:"center", alignItems:"center", width:"99%", height:160 }}>
					
		<Pressable onPress={()=>console.log("bonjour")} style={{ width: "100%", height: "100%" }}>
			<Image source={{ 
					uri: image }}
					style={{ width: "100%", height: "100%", backgroundColor:"light grey" }}
				/>
			{/*<Text style={{color:"white"}}>{arg1.name}</Text>*/}
		</Pressable>

		</View>
	</View>
}
