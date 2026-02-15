import {Errors} from '@bloovo/web-core/models';
import {ReactNode} from 'react';

export interface IKbSecondaryListLayoutProps {
	children: ReactNode;
	error?: Errors | null;
	isLoading?: boolean;
	page?: number;
	pages?: number;
	totalDocs?: number;
	contentLoading: ReactNode;
	customPageKey?: string;
	queryString: string;
}
