import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import type {TablerIcon} from '@core-adapter/_lib/model/tabler-icon.type';
import {IDashboardComponent} from './dashboard-layout.interface';

export interface IDashboardJobBreakdown {
	years_dropdown?: string[];
	total_published_jobs: number;
	cancelled_job: number;
	total_on_hold_count: number;
	total_number_of_vacancies: number;
	total_number_of_balance: number;
	total_number_of_requisitions: number;
	total_number_of_successful: number;
	total_number_of_transfer: number;
	total_number_of_sourcing: number;
	total_number_of_referred_candidates: number;
	job_analysis: {
		total: {
			active_count: number;
			expired_count: number;
			on_hold_count: number;
			cancelled_count: number;
			closed_count: number;
		};
		active_vacancies_breakdown: {
			number_of_vacancies: number;
			closed_vacancies: number;
			open_vacancies: number;
		};
		expired_vacancies_breakdown: {
			number_of_vacancies: number;
			closed_vacancies: number;
			open_vacancies: number;
		};
	};
	active_jobs_ageing: {
		buckets: Array<{
			key: string;
			from: number;
			to: number;
			doc_count: number;
		}>;
	};
}

export interface IJobsAgeing {
	fromTenDays: number;
	fromTwentyDays: number;
	fromThirtyDays: number;
	olderThanThirtyDays: number;
}

export interface IJobDetailStat {
	key: string;
	is_hidden: boolean;
}

export interface StatConfig {
	titleKey: string;
	icon: TablerIcon;
	getValue: (data: IDashboardJobBreakdown) => number;
}

export interface DashboardJobDetailsProps {
	isEditMode?: boolean;
	stats: IJobDetailStat[];
	components?: IDashboardComponent[];
	reorderStats: (activeId: string, overId: string) => void;
	toggleStatVisibility: (key: string) => void;
}

export interface DashboardJobDetailStatProps {
	label: string;
	icon: TablerIcon;
	getValue: (data: IDashboardJobBreakdown) => number;
}

export interface IUseDashboardJobDetailsLayout {
	stats: IJobDetailStat[];
	reorderStats: (activeId: string, overId: string) => void;
	toggleStatVisibility: (id: string) => void;
}

export interface IUseDashboardJobDetails {
	data: IDashboardJobBreakdown | undefined;
	isLoading: boolean;
	yearsDropdown?: string[];
}

export interface IUseDashboardJobDetailsModal {
	modalState: IModalActiveState | null;
	closeModal: () => void;
	handleStatClick: (statId: string) => void;
}

export interface IDashboardJobDetailsViewProps {
	stats: IJobDetailStat[];
	statConfigs: Record<string, StatConfig>;
	data: IDashboardJobBreakdown | undefined;
	isLoading: boolean;
	modalState: IModalActiveState | null;
	closeModal: () => void;
	handleStatClick: (statId: string) => void;
}
