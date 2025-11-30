import {StyleProp} from '@mantine/core';

type IKBBadgeResponsiveInput = StyleProp<number | string>;

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: IKBBadgeResponsiveInput | string | number;
	type: string;
	onClick?: () => void;
	w?: IKBBadgeResponsiveInput | string | number;
	flex?: IKBBadgeResponsiveInput | string | number;
}
