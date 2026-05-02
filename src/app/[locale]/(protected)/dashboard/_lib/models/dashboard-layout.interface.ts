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

export interface IBaseDashboardLayout {
	layout: IDashboardLayout;
	isEditMode: boolean;
}

export interface IDashboardActions {
	reorderSections: (args: {activeId: string; overId: string}) => void;
	reorderComponents: (args: {sectionId: string; activeId: string; overId: string}) => void;
	toggleSectionVisibility: (args: {sectionId: string}) => void;
	toggleComponentVisibility: (args: {sectionId: string; componentId: string}) => void;
}

export interface IDashboardStatsActions {
	reorderStats: (activeId: string, overId: string) => void;
	toggleStatVisibility: (key: string) => void;
}

export interface IDashboardComponentMapProps extends IBaseDashboardLayout, IDashboardStatsActions {}
