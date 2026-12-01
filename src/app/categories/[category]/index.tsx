import { useLocalSearchParams } from "expo-router";
import { Text, View, ActivityIndicator , FlatList} from "react-native";
import GameCard  from "../../components/gameCard";
import { useState, useEffect } from "react";

export default () => {
	const { category } = useLocalSearchParams()
	const [image, setImage]=useState(null);
	const [jeux, setJeux]=useState(null);
	async function charger_jeux(){
	console.log(category);
		
		const reponse = await fetch(`https://steam-api.loshido.me/games?category=${category}`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
        const data = await reponse.json();
        setJeux(data.games);
		console.log(data);
    
	}

	useEffect(() => {
        charger_jeux();
      }, []);
    
      if(!jeux){
        return (<ActivityIndicator/>);
      }
	

	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
		<Text>Affiche tous les jeux de la catégory "{ category }"</Text>

		<FlatList data={jeux} 
      	keyExtractor={(item) => String(item.appid)} numColumns={2} columnWrapperStyle={{ gap: 12, justifyContent:"center"}}
		contentContainerStyle={{ padding: 5, gap: 5 }}
		renderItem={({item})=><GameCard arg1={item}/>}/>
		
	</View>
}
