import type {ComponentType} from 'react';
import type {IconProps} from '@tabler/icons-react';

export interface IJobSource {
	source: string;
	count: number;
}

export interface IJobSourceEnriched extends IJobSource {
	icon: ComponentType<IconProps>;
	color: string;
}

export interface IDashboardJobSources {
	docs: IJobSource[];
}

export interface DashboardSourceCardProps {
	source: string;
	count: number;
	color?: string;
	isLoading?: boolean;
	Icon: ComponentType<IconProps>;
}

export interface IUseDashboardJobSources {
	jobSourcesData: IDashboardJobSources | undefined;
	isLoading: boolean;
}
