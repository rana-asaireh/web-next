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
}

export interface DashboardDraggableWrapperProps {
	id: string;
	isHidden: boolean;
	children: React.ReactNode;
	isEditMode: boolean;
	isSection?: boolean;
	isParentSectionHidden?: boolean;
	disableOverlay?: boolean;
	onToggleVisibility: () => void;
}

export interface DashboardSortableListProps {
	items: Array<{key: string}>;
	children: React.ReactNode;
	strategy?: SortingStrategy;
	onReorder: (activeId: string, overId: string) => void;
	restrictToParent?: boolean;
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

export interface DashboardLayoutProps {
	componentMap: Record<string, React.ReactNode>;
	layout: IDashboardLayout;
	isEditMode: boolean;
	reorderSections: (args: {activeId: string; overId: string}) => void;
	reorderComponents: (args: {sectionId: string; activeId: string; overId: string}) => void;
	toggleSectionVisibility: (args: {sectionId: string}) => void;
	toggleComponentVisibility: (args: {sectionId: string; componentId: string}) => void;
	sectionTitleActions?: Record<string, React.ReactNode>;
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
