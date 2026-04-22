import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {TBreakdownType} from '@dashboard/_lib/models/dashboard-job-requisitions.interface';

export const BREAKDOWN_TITLE_KEY_MAP: Record<TBreakdownType, string> = {
	org_structure: 'by_org_structure',
	country: 'by_country',
	budgeted_salary: 'by_budgeted_salary'
};

export const DEFAULT_JOB_REQUISITIONS_LAYOUT: IDashboardLayout = {
	sections: [
		{
			key: 'jobs-requisition-stats',
			title: 'jobs_requisition_stats',
			is_hidden: false,
			components: [
				{key: 'requisition-stats', title: '', is_hidden: false, grid_col_props: {span: {base: 12, xl: 4}}},
				{key: 'requested-vacancies', title: '', is_hidden: false, grid_col_props: {span: {base: 12, xl: 8}}}
			]
		},
		{
			key: 'job-requisition-time-calc',
			title: 'job_requisition_time_calculation',
			is_hidden: false,
			components: [
				{key: 'requisition-global-stats', title: '', is_hidden: false, grid_col_props: {span: 12}},
				{key: 'requisition-stepper-list', title: '', is_hidden: false, grid_col_props: {span: 12}}
			]
		},
		{
			key: 'requisition-breakdown',
			title: 'overview_of_job_requisitions',
			is_hidden: false,
			components: [
				{
					key: 'breakdown-org-structure',
					title: '',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'breakdown-country',
					title: '',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'breakdown-budgeted-salary',
					title: '',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				}
			]
		}
	],
	job_detail_stats: []
};
