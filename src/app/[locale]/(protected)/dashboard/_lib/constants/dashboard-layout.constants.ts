import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';
import {DEFAULT_JOB_DETAILS_STATS} from './dashboard-jobs-analytics.constants';

export const DEFAULT_DASHBOARD_LAYOUT: IDashboardLayout = {
	sections: [
		{
			key: 'job-and-vacancy-stats',
			title: 'job_and_vacancy_stats',
			is_hidden: false,
			components: [
				{
					key: 'published-jobs',
					title: 'published_jobs',
					is_hidden: false,
					grid_col_props: {span: {md: 6, lg: 4}}
				},
				{
					key: 'active-vacancies',
					title: 'active_vacancies',
					is_hidden: false,
					grid_col_props: {span: {md: 6, lg: 4}}
				},
				{
					key: 'expired-vacancies',
					title: 'expired_vacancies',
					is_hidden: false,
					grid_col_props: {span: {md: 6, lg: 4}}
				}
			]
		},
		{
			key: 'applications-stats',
			title: 'applications_stats',
			is_hidden: false,
			components: [
				{
					key: 'jobs-vs-applications',
					title: 'jobs_vs_applications',
					is_hidden: false
				}
			]
		},
		{
			key: 'jobs-by-countries-cities',
			title: 'jobs_by_countries_cities',
			is_hidden: false,
			components: [
				{
					key: 'jobs-by-locations',
					title: 'jobs_by_locations',
					is_hidden: false,
					grid_col_props: {span: {md: 6}}
				},
				{
					key: 'activities',
					title: 'activities',
					is_hidden: false,
					grid_col_props: {span: {md: 6}}
				}
			]
		},
		{
			key: 'job-sourcing-summary',
			title: 'job_sourcing_summary',
			is_hidden: false,
			components: [
				{
					key: 'job-sourcing-summary',
					title: 'job_sourcing_summary',
					is_hidden: false
				}
			]
		},
		{
			key: 'applicants-analysis',
			title: 'applicants_analysis',
			is_hidden: false,
			components: [
				{
					key: 'applicants-analysis-by-country',
					title: 'by_country',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'applicants-analysis-by-city',
					title: 'by_city',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'applicants-analysis-by-nationality',
					title: 'by_nationality',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'applicants-analysis-by-age-groups',
					title: 'by_age_groups',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'applicants-analysis-by-education',
					title: 'by_education_background',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					key: 'applicants-analysis-by-gender',
					title: 'by_gender',
					is_hidden: false,
					grid_col_props: {span: {base: 12, sm: 6, lg: 4}}
				}
			]
		},
		{
			key: 'job-details-section',
			title: 'job_details',
			is_hidden: false,
			components: [
				{
					key: 'job-details',
					title: 'job_details',
					is_hidden: false,
					grid_col_props: {span: {md: 8}}
				},
				{
					key: 'offer-details',
					title: 'offer_details',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				}
			]
		},
		{
			key: 'hiring-pipeline',
			title: 'hiring_pipeline',
			is_hidden: false,
			hide_title: true,
			components: [
				{
					key: 'current-hiring-status',
					title: 'current_hiring_status',
					is_hidden: false
				},
				{
					key: 'last-stage-status',
					title: 'last_stage_status',
					is_hidden: false
				}
			]
		},
		{
			key: 'funnel-analytics-section',
			title: 'funnel_analytics',
			is_hidden: false,
			hide_title: false,
			components: [
				{
					key: 'recruitment-funnel',
					title: 'recruitment_funnel',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				},
				{
					key: 'recruitment-process-length',
					title: 'length_of_recruitment_process',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				},
				{
					key: 'recruitment-metrics',
					title: 'recruitment_metrics',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				}
			]
		},
		{
			key: 'recruitment-conversions-section',
			title: 'recruitment_conversions',
			is_hidden: false,
			hide_title: true,
			components: [
				{
					key: 'recruitment-conversions',
					title: 'recruitment_conversions',
					is_hidden: false
				}
			]
		},
		{
			key: 'job-lists-section',
			title: 'job_lists',
			is_hidden: false,
			hide_title: true,
			components: [
				{
					key: 'recently-added-jobs',
					title: 'recently_added_jobs_v1',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				},
				{
					key: 'soon-to-expire-jobs',
					title: 'soon_to_expire_jobs',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				},
				{
					key: 'expired-job-list',
					title: 'expired_jobs_v1',
					is_hidden: false,
					grid_col_props: {span: {md: 4}}
				}
			]
		}
	],
	job_detail_stats: DEFAULT_JOB_DETAILS_STATS
};
