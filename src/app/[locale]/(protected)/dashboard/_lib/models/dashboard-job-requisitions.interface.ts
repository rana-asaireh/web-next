import {IElasticAggregation, IElasticAggregationBucket} from './dashboard-applicants-analysis.interface';
import {InputSchema} from '@bloovo/web-core/ui';
import {IRequisitionApprover, IDashboardHookBase} from './dashboard.interface';

export interface INestedAggregationItem {
	key: string;
	doc_count: number;
	value?: IElasticAggregation;
}

export interface IDashboardJobRequisitionBreakdown {
	job_analysis: {
		total: {
			all_jobs: number;
			active_count: number;
			expired_count: number;
			on_hold_count: number;
			cancelled_count: number;
			closed_count: number;
			published_jobs: number;
		};
	};
	org_structure: INestedAggregationItem[];
	country: INestedAggregationItem[];
	budgeted_salary: IElasticAggregationBucket[];
}

export interface IUseDashboardJobRequisitionsFilter {
	filterSchema: InputSchema[];
	isLoading: boolean;
	handleRadioChange: (args: {inputValue: string}) => void;
	handleJobChange: (args: {inputValue: string}) => void;
}

export interface IDashboardApproverStatCardProps {
	title: string;
	name?: string;
	days?: number;
	unit: string;
	subLabel?: string;
	valueColor?: string;
	bg?: string;
	isLoading?: boolean;
}

export interface IDashboardStatusMiniCardProps {
	label: string;
	value: number | undefined;
	color: string;
	isLoading: boolean;
}

export type TBreakdownType = 'org_structure' | 'country' | 'budgeted_salary';

export interface IUseDashboardJobRequisitionsLayout extends IDashboardHookBase {}

export interface IApproverStepperListProps {
	approvers: IRequisitionApprover[];
}

export interface IRequisitionApproverStatsProps {
	fastestApprover?: IRequisitionApprover;
	slowestApprover?: IRequisitionApprover;
}

export interface IRequisitionCountCardProps {
	total: number | undefined;
	avgTimeToPublish: number | undefined;
	isLoading: boolean;
	isRTL: boolean;
}

export interface IRequisitionStatusPanelProps {
	stats:
		| {
				approved?: number;
				pending?: number;
				rejected?: number;
				on_hold?: number;
				cancelled?: number;
		  }
		| undefined;
	isLoading: boolean;
}
