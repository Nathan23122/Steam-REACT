import { Pressable, Text, View } from 'react-native';
import Svg, { Path, SvgProps } from 'react-native-svg';

export const Icon = (props: Partial<SvgProps>) => <Svg viewBox="0 0 24 24"
	fill="none" strokeWidth="2"
	strokeLinecap="round" strokeLinejoin="round" {...props}>
	<Path d="M3 19h18" />
	<Path d="M15 12H3" />
	<Path d="M9 5H3" />
</Svg>

interface Props {
	sort: 'asc' | 'desc'
	onPress?: () => void
}
export default ({ sort, onPress }: Props) => {
	return <Pressable
		onPress={onPress}
		style={{
			display: 'flex',
			flexDirection: "row",
			alignItems: "center",
			gap: 8,

			borderRadius: 4,
			paddingVertical: 8,
			paddingHorizontal: 8,
			backgroundColor: "#FFF2"
		}}>
		<Icon width={24} height={24} stroke={"white"}
			style={{ transform: sort === "desc" ? [{ rotate: '180deg' }] : undefined }} />
		<Text style={{ color: "white", fontWeight: 600 }}>
			{sort === 'asc' ? 'Abc' : 'Cba'}
		</Text>
	</Pressable>
}
