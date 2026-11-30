import Svg, { Circle, Path, SvgProps } from 'react-native-svg';

export default (props: Partial<SvgProps>) => <Svg viewBox="0 0 24 24"
	fill="none" strokeLinejoin="round"
	stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
	<Path d="m21 21-4.34-4.34"/>
	<Circle cx="11" cy="11" r="8"/>
</Svg>
