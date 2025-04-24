export interface IJbCardActionButton {
	color: string;
	icon: React.ElementType;
	onClick: () => void;
	tooltipTitle?: string;
	loading?: boolean;
	permissions?: string[];
	allowedUserTypes?: string[];
}
