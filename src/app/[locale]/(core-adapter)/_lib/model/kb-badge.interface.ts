import {StyleProp} from '@mantine/core';

type IKBBadgeResponsiveInput = StyleProp<number | string> | number | string;

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: IKBBadgeResponsiveInput;
	type: string;
	onClick?: () => void;
	w?: IKBBadgeResponsiveInput;
	flex?: IKBBadgeResponsiveInput;
}
