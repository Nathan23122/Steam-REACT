import { useLocalSearchParams } from "expo-router";
import { Text, View, ActivityIndicator , FlatList, Pressable} from "react-native";
import GameCard  from "../../components/gameCard";
import { useRouter } from 'expo-router';
import { useState, useEffect } from "react";

export default () => {
	const { category } = useLocalSearchParams()
	const [image, setImage]=useState(null);
	const [jeux, setJeux]=useState(null);
	const [categories, setCategories]=useState(null);
    const router = useRouter();
	const [categories_afficher, setAfficher]=useState(false);
	const [page, setPage]=useState(1);
	async function charger_jeux(){
	//console.log(category);
		
		const reponse = await fetch(`https://steam-api.loshido.me/games?category=${category}&page=${page}&per_page=50`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
        const data = await reponse.json();
        setJeux(data.games);
		//console.log(data);
    
	}

	async function charger_categories(){
		const reponse = await fetch(`https://steam-api.loshido.me/categories`, {
		headers: { Authorization: "Bearer e1FXJPSYawpohTkJ2wWUq3iP0jk79FEEFrUvpNmYlJI=" }
		});
        const data = await reponse.json();
        setCategories(data);
    
	}
	  console.log("Page demandée :", page);

	useEffect(() => {
        charger_jeux();
		charger_categories();
      }, [page]);
    
      if(!jeux || !categories){
        return (<ActivityIndicator/>);
      }
	

	return <View style={{
		flex: 1,
		display: "flex",
		justifyContent: "center", alignItems: "center"
	}}>
		<Pressable onPress={()=>setAfficher(!categories_afficher)}>
			<Text>{categories.find((elem)=>elem.id==String(category)).name}</Text>
		</Pressable>
		<FlatList data={categories}
      	keyExtractor={(item) => String(item.id)} 
		renderItem={({item})=>
			<Pressable onPress={()=>router.replace(`/categories/${item.id}`)}>
				<Text>{item.name}</Text>
			</Pressable>}
		style={categories_afficher? {height:"30%", backgroundColor:"white", width:"70%"}: {display:"none"}}
		/>


		<FlatList data={jeux} 
      	keyExtractor={(item) => String(item.appid)} numColumns={2} columnWrapperStyle={{ gap: 12, justifyContent:"center"}}
		contentContainerStyle={{ padding: 5, gap: 5 }}
		renderItem={({item})=><GameCard arg1={item}/>}
		style={{margin:15, width:"95%"}}
		  ListFooterComponent={
    <View style={{ alignItems:"center" }}>
		<Text>Page {page}</Text>
			<View style={{flexDirection:"row", marginBottom:60}}>
				<Pressable onPress={()=>{if(page-1>0){setPage(page-1)}}}
					style={{backgroundColor:"blue", width: 35, height:35, justifyContent:"center", alignItems:"center"}}
				>
					<Text>{"<-"}</Text>
				</Pressable>
				<Pressable onPress={()=>setPage(page+1)}
						style={{backgroundColor:"green", width: 35, height:35, justifyContent:"center", alignItems:"center"}}
				>
					<Text>{"->"}</Text>
				</Pressable>
		</View>
    </View>
  }
		/>

		
	</View>
}
