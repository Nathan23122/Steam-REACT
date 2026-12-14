import { Pressable, Text, TextInput, View } from 'react-native';
import Search from "@/components/icons/search"

interface Props {
	onInput?: (search: string) => Promise<void> | void
}
export default ({ onInput }: Props) => {
	return <View
		style={{
			flex: 1,
			display: 'flex',
			flexDirection: "row",
			alignItems: "center",
			gap: 8,

			borderRadius: 4,
			padding: 8,
			backgroundColor: "#FFF2"
		}}>
		<Search width={24} height={24} stroke={"white"} />
		<TextInput
			onChangeText={e => onInput && onInput(e)}
			placeholder='Action, Funny...'
			placeholderTextColor="#FFF2"
			style={{
				color: "white",
				fontWeight: 600,
				flex: 1,
				outlineWidth: 0,
				paddingVertical: 8,
				paddingHorizontal: 4,
				marginVertical: -4,
				marginRight: -4,
			}}>
		</TextInput>
	</View>
}
