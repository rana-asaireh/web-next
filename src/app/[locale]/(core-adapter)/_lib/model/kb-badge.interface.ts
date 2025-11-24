export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?:
		| string
		| number
		| {
				base?: string | number;
				xs?: string | number;
				sm?: string | number;
				md?: string | number;
				lg?: string | number;
				xl?: string | number;
		  };
	type: string;
	onClick?: () => void;
	w?:
		| string
		| number
		| {
				base?: string | number;
				xs?: string | number;
				sm?: string | number;
				md?: string | number;
				lg?: string | number;
				xl?: string | number;
		  };
}
