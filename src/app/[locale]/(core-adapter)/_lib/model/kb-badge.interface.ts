export type IKBBadgeResponsiveInput =
	| {
			base?: number | (string & {});
			xs?: number | (string & {});
			sm?: number | (string & {});
			md?: number | (string & {});
			lg?: number | (string & {});
			xl?: number | (string & {});
			[key: string]: number | (string & {}) | undefined;
	  }
	| string
	| number;

export interface IKbBadgeProps {
	title?: string;
	children?: React.ReactNode;
	miw?: IKBBadgeResponsiveInput | string | number;
	type: string;
	onClick?: () => void;
	w?: IKBBadgeResponsiveInput | string | number;
	flex?: IKBBadgeResponsiveInput | string | number;
}
