import Svg, { Rect, SvgProps } from 'react-native-svg';

export default (props: Partial<SvgProps>) => <Svg viewBox="0 0 24 24"
	fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
	<Rect width="18" height="18" x="3" y="3" rx="2" />
</Svg>
