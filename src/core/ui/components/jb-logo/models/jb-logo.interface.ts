import {ImageLoading} from './jb-logo.type';

export interface IJbLogo {
	height?: number;
	width?: number;
	fit?: string;
	loading?: ImageLoading;
	priority?: boolean;
	fill?: boolean;
	className?: string;
}
