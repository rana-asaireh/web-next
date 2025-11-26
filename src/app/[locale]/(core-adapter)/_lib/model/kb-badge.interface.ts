import type {AppShellResponsiveSize} from '@mantine/core';

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: AppShellResponsiveSize | string | number;
	type: string;
	onClick?: () => void;
	w?: AppShellResponsiveSize | string | number;
	flex?: AppShellResponsiveSize | string | number;
}
