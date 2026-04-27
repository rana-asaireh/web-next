import React from 'react';
import {SortingStrategy} from '@dnd-kit/sortable';
import {IDashboardLayout} from './dashboard-layout.interface';
import {ReadonlyURLSearchParams} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';

export interface IDashboardFormData {
	timeFrameApplication?: string;
	timeFrameLocation?: string;
	dateToApplication?: string | Date;
	dateToLocation?: string | Date;
	dateFromApplication?: string | Date;
	dateFromLocation?: string | Date;
	yearlyLocation?: string;
	yearlyApplication?: string;
	quarterlyLocation?: string;
	quarterlyApplication?: string;
	yearly?: string;
	quarterly?: string;
	vacancy_analysis_type?: string;
	vacancy_analysis_year?: string;
	locationType?: string;
	jobStatus?: string;
	jobStatusLocation?: string[];
	jobStatusApplication?: string[];
	posted_date?: [Date | null, Date | null];
	country?: string[];
	city?: string[];
	sector?: string[];
	functional_area?: string[];
	job_type?: string[];
	hiring_status_stage_template?: string;
	last_stage_status_template?: string;
	funnel_analytics_stage_template?: string;
	rc_recruiters?: string[];
	rc_jobs?: string[];
	selectedJobsType?: string;
	job_post?: string;
	budgeted_year?: string;
	requested_year?: string;
	candidate_year?: string;
	recent_reg_education?: string;
	recent_reg_date_from?: string | Date;
	recent_reg_date_to?: string | Date;
	recent_reg_nationality?: string;
	recent_reg_country?: string;
	recent_reg_city?: string;
}

export interface DashboardDraggableWrapperProps {
	id: string;
	isHidden: boolean;
	children: React.ReactNode;
	isEditMode: boolean;
	isSection?: boolean;
	onToggleVisibility: () => void;
}

export interface DashboardSortableListProps {
	items: Array<{key: string}>;
	children: React.ReactNode;
	strategy?: SortingStrategy;
	onReorder: (activeId: string, overId: string) => void;
}

export interface IUseDashboardFilterApplication {
	onSegmentChange: ({inputName}: {inputName: string}) => void;
	getQueryParamsBasedOnTimeOptions: ({
		searchParams,
		additionalParams
	}: {
		searchParams: ReadonlyURLSearchParams;
		additionalParams?: FieldValues;
	}) => FieldValues;
	dashboardSelectedSegmentInputSchema: InputSchema[];
}

export interface IDashboardLayoutProps {
	componentMap: Record<string, React.ReactNode>;
	layout: IDashboardLayout;
	isEditMode: boolean;
	reorderSections: (args: {activeId: string; overId: string}) => void;
	reorderComponents: (args: {sectionId: string; activeId: string; overId: string}) => void;
	toggleSectionVisibility: (args: {sectionId: string}) => void;
	toggleComponentVisibility: (args: {sectionId: string; componentId: string}) => void;
	sectionTitleActions?: Record<string, React.ReactNode>;
	sectionSubHeaders?: Record<string, React.ReactNode>;
}

export interface IUseDashboardLayout {
	layout: IDashboardLayout;
	isEditMode: boolean;
	isLoading: boolean;
	isSaving: boolean;
	toggleEditMode: () => Promise<void>;
	reorderSections: (args: {activeId: string; overId: string}) => void;
	reorderComponents: (args: {sectionId: string; activeId: string; overId: string}) => void;
	toggleSectionVisibility: (args: {sectionId: string}) => void;
	toggleComponentVisibility: (args: {sectionId: string; componentId: string}) => void;
	reorderStats: (activeId: string, overId: string) => void;
	toggleStatVisibility: (key: string) => void;
	resetLayout: () => Promise<void>;
}

export interface IDashboardTab {
	value: string;
	label: string;
	path: string;
}

export interface IDashboardReportModalProps {
	opened: boolean;
	onClose: () => void;
	onConfirm: (data: {stageTemplate: string}) => void;
}

export interface IRequisitionApprover {
	approver: {
		full_name: string;
	};
	took?: number;
}

export interface IRequisitionCalculationDoc {
	_id?: string;
	job_post: {
		basic_details: {
			title: string;
		};
		extra_details: {
			start_date: string;
			expiry_date: string;
		};
	};
	total_time_to_approve: number;
	approvers: IRequisitionApprover[];
	fastest_approver?: IRequisitionApprover;
	slowest_approver?: IRequisitionApprover;
}

export interface IDashboardBudgetedVacancies {
	total_number_of_budgeted_vacancies_in_year?: number;
	avg_days_to_approve?: number;
	years_dropdown?: string[];
}

export interface IDashboardRequestedVacanciesStats {
	total_number_of_requisitions?: number;
	avg_time_to_publish?: number;
	stats?: {
		approved?: number;
		pending?: number;
		rejected?: number;
		on_hold?: number;
		cancelled?: number;
	};
	years_dropdown?: string[];
}

export interface IDashboardJobRequisitionCalculation {
	data: {
		docs: IRequisitionCalculationDoc[];
		totalDocs: number;
		limit: number;
		page: number;
		totalPages: number;
	};
	average_days_to_approve?: number;
	fastest_approver?: IRequisitionApprover;
	slowest_approver?: IRequisitionApprover;
}

export interface IDashboardYearSelectProps {
	paramName: keyof Pick<IDashboardFormData, 'budgeted_year' | 'requested_year' | 'candidate_year'>;
	years?: (string | number)[];
}
