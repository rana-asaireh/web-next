import {Errors} from '@bloovo/web-core/models';
import {IKbDrawerFilterWrapperProps} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/models/kb-drawer-filter-wrapper.interface';
import {GridColProps} from '@mantine/core';
import {ReactNode} from 'react';

export interface IKbPrimaryListLayoutProps {
	children: ReactNode;
	headerSecondaryChildren?: ReactNode;
	filterSchemaProps?: Omit<IKbDrawerFilterWrapperProps, 'searchParamsUrl'>;
	error?: Errors | null;
	isLoading?: boolean;
	page?: number;
	pages?: number;
	totalDocs?: number;
	contentLoading?: ReactNode;
	numberOfCards?: number;
	numberOfRightActions?: number;
	span?: GridColProps['span'];
	customSearchKey?: string;
	customPageKey?: string;
}
export interface IKbPrimaryListLayoutHeaderProps {
	headerSecondaryChildren?: ReactNode;
	filterSchemaProps?: Omit<IKbDrawerFilterWrapperProps, 'searchParamsUrl'>;
	searchParamsUrl: Record<string, string | string[]>;
	customSearchKey?: string;
}
