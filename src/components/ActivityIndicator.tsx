import { ActivityIndicator, ActivityIndicatorProps } from "react-native";

export default (props: ActivityIndicatorProps) => <ActivityIndicator
	color="#FFF" {...props}
	style={{
		height: "100%",
		backgroundColor: "#1C202C",
		...props.style || {}
	}} />
