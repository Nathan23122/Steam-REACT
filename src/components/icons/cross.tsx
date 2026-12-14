import Svg, { Path, SvgProps } from 'react-native-svg';

export default (props: Partial<SvgProps>) => <Svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
	<Path d="M18 6 6 18" />
	<Path d="m6 6 12 12" />
</Svg>
