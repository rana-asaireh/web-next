import {MantineStyleProps} from '@mantine/core';

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: MantineStyleProps['miw'];
	type: string;
	onClick?: () => void;
	w?: MantineStyleProps['w'];
	flex?: MantineStyleProps['flex'];
	rightSection?: React.ReactNode;
}
