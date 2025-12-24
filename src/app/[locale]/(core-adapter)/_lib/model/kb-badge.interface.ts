import {StyleProp} from '@mantine/core';

type IKbBadgeResponsiveInput = StyleProp<number | string> | number | string;

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: IKbBadgeResponsiveInput;
	type: string;
	onClick?: () => void;
	w?: IKbBadgeResponsiveInput;
	flex?: IKbBadgeResponsiveInput;
	rightSection?: React.ReactNode;
}
