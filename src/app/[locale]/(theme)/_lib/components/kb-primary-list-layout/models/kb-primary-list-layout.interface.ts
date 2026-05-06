import {Errors} from '@bloovo/web-core/models';
import {IResetConfig, ITopSearchPrimaryConfigs} from '@bloovo/web-core/ui';
import {IKbDrawerFilterWrapperProps} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/models/kb-drawer-filter-wrapper.interface';
import {GridColProps} from '@mantine/core';
import {ReactNode} from 'react';

export interface IKbPrimaryListLayoutProps {
	children: ReactNode;
	headerSecondaryChildren?: ReactNode;
	subHeaderChildren?: ReactNode;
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
	searchResetConfig: IResetConfig;
	searchCustomConfigs?: ITopSearchPrimaryConfigs;
	customPageKey?: string;
	numberOfLoadingActions?: number;
	updateOnSubmit?: boolean;
	withSearch?: boolean;
	additionalParams?: Record<string, string[]>;
	withSearch?: boolean;
	disableMinHeight?: boolean;
}
export interface IKbPrimaryListLayoutHeaderProps {
	headerSecondaryChildren?: ReactNode;
	filterSchemaProps?: Omit<IKbDrawerFilterWrapperProps, 'searchParamsUrl'>;
	searchParamsUrl: Record<string, string | string[]>;
	searchResetConfig: IResetConfig;
	searchCustomConfigs?: ITopSearchPrimaryConfigs;
	subHeaderChildren?: ReactNode;
	updateOnSubmit?: boolean;
	withSearch?: boolean;
}
