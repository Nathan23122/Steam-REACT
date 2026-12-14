import { Link, router } from "expo-router";
import { Text, View, StyleSheet, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator , FlatList, Pressable} from "react-native";
import { useState, useEffect } from "react";
export default function GameCard({arg1}: any) {
	//console.log(arg1.image);
	const [image, setImage]=useState(null);
	const [erreur, setErreur]=useState(false);
	//console.log(arg1.category+ arg1.name);

	async function charger_image(){
		try{
					const reponse = await fetch(`https://steam-api.loshido.me/games/${arg1.appid}`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
		const data = await reponse.json();
        setImage(data.images.header);
		}
		catch(error){
			console.log("Erreur fetch :", error);
			setErreur(true);
		}
    
	}

	useEffect(() => {
		charger_image();
      }, []);
    
    if(!image && !erreur){
    	return (<ActivityIndicator/>);
    }
	if(erreur){
		return <Pressable style={[styles.carte_jeu, {width:"48%"}]}><Text style={{fontWeight:"bold"}}>{arg1.name}</Text></Pressable>
	}
	

	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
	
    <View style={styles.carte_jeu}>
					
		<Pressable onPress={()=>router.push(`/games/${arg1.appid}`)} style={{ width: "100%", height: "100%" }}>
			<Image source={{ 
					uri: image }}
					style={[{position:"absolute"}, styles.carte_jeu]}
				/>
			{/*<Text style={{color:"white"}}>{arg1.name}</Text>*/}
		</Pressable>

		</View>
	</View>
}


export const styles = StyleSheet.create({
  carte_jeu:{
	justifyContent:"center", 
	alignItems:"center", 
	width:"99%", 
	height:160,
	backgroundColor:"#343b51", 
	borderRadius:20,
  },
});