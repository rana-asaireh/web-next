import {GridColProps} from '@mantine/core';
import {IJobDetailStat} from './dashboard-jobs-breakdown.interface';

export interface IDashboardComponent {
	key: string;
	title: string;
	is_hidden: boolean;
	grid_col_props?: GridColProps;
	required_permissions?: string[];
	components?: IDashboardComponent[];
}

export interface IDashboardSection {
	key: string;
	title: string;
	is_hidden: boolean;
	hide_title?: boolean;
	components: IDashboardComponent[];
}

export interface IDashboardLayout {
	sections: IDashboardSection[];
	job_detail_stats: IJobDetailStat[];
}

export interface IDashboardComponentMapProps {
	isEditMode: boolean;
	layout: IDashboardLayout;
	reorderStats: (activeId: string, overId: string) => void;
	toggleStatVisibility: (key: string) => void;
}
