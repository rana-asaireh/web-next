export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	px?: string | number;
	miw?: string | number;
	tt?: string;
	type: string;
	clickable?: boolean;
	onClick?: () => void;
	w?: string | number;
}
