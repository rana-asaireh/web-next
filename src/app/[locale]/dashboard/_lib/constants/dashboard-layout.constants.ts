import {IDashboardLayout} from '@dashboard/_lib/models/dashboard-layout.interface';

export const DEFAULT_DASHBOARD_LAYOUT: IDashboardLayout = {
	sections: [
		{
			id: 'job-and-vacancy-stats',
			title: 'job_and_vacancy_stats',
			isHidden: false,
			components: [
				{
					id: 'published-jobs',
					title: 'published_jobs',
					isHidden: false,
					gridColProps: {span: {md: 6, lg: 4}}
				},
				{
					id: 'active-vacancies',
					title: 'active_vacancies',
					isHidden: false,
					gridColProps: {span: {md: 6, lg: 4}}
				},
				{
					id: 'expired-vacancies',
					title: 'expired_vacancies',
					isHidden: false,
					gridColProps: {span: {md: 6, lg: 4}}
				}
			]
		},
		{
			id: 'applications-stats',
			title: 'applications_stats',
			isHidden: false,
			components: [
				{
					id: 'jobs-vs-applications',
					title: 'jobs_vs_applications',
					isHidden: false
				}
			]
		},
		{
			id: 'jobs-by-countries-cities',
			title: 'jobs_by_countries_cities',
			isHidden: false,
			components: [
				{
					id: 'jobs-by-locations',
					title: 'jobs_by_locations',
					isHidden: false,
					gridColProps: {span: {md: 6}}
				},
				{
					id: 'activities',
					title: 'activities',
					isHidden: false,
					gridColProps: {span: {md: 6}}
				}
			]
		},
		{
			id: 'job-sourcing-summary',
			title: 'job_sourcing_summary',
			isHidden: false,
			components: [
				{
					id: 'job-sourcing-summary',
					title: 'job_sourcing_summary',
					isHidden: false
				}
			]
		},
		{
			id: 'applicants-analysis',
			title: 'applicants_analysis',
			isHidden: false,
			components: [
				{
					id: 'applicants-analysis-by-country',
					title: 'by_country',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					id: 'applicants-analysis-by-city',
					title: 'by_city',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					id: 'applicants-analysis-by-nationality',
					title: 'by_nationality',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					id: 'applicants-analysis-by-age-groups',
					title: 'by_age_groups',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					id: 'applicants-analysis-by-education',
					title: 'by_education_background',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				},
				{
					id: 'applicants-analysis-by-gender',
					title: 'by_gender',
					isHidden: false,
					gridColProps: {span: {base: 12, sm: 6, lg: 4}}
				}
			]
		},
		{
			id: 'job-details-section',
			title: 'job_details',
			isHidden: false,
			components: [
				{
					id: 'job-details',
					title: 'job_details',
					isHidden: false,
					gridColProps: {span: {md: 8}}
				},
				{
					id: 'offer-details',
					title: 'offer_details',
					isHidden: false,
					gridColProps: {span: {md: 4}}
				}
			]
		},
		{
			id: 'hiring-pipeline',
			title: 'hiring_pipeline',
			isHidden: false,
			hideTitle: true,
			components: [
				{
					id: 'current-hiring-status',
					title: 'hiring_pipeline',
					isHidden: false
				}
			]
		},
		{
			id: 'funnel-analytics-section',
			title: 'funnel_analytics',
			isHidden: false,
			hideTitle: true,
			components: [
				{
					id: 'funnel-analytics',
					title: 'funnel_analytics',
					isHidden: false
				}
			]
		},
		{
			id: 'recruitment-conversions-section',
			title: 'recruitment_conversions',
			isHidden: false,
			hideTitle: true,
			components: [
				{
					id: 'recruitment-conversions',
					title: 'recruitment_conversions',
					isHidden: false
				}
			]
		},
		{
			id: 'job-lists-section',
			title: 'job_lists',
			isHidden: false,
			hideTitle: true,
			components: [
				{
					id: 'recently-added-jobs',
					title: 'recently_added_jobs_v1',
					isHidden: false,
					gridColProps: {span: {md: 4}}
				},
				{
					id: 'soon-to-expire-jobs',
					title: 'soon_to_expire_jobs',
					isHidden: false,
					gridColProps: {span: {md: 4}}
				},
				{
					id: 'expired-job-list',
					title: 'expired_jobs_v1',
					isHidden: false,
					gridColProps: {span: {md: 4}}
				}
			]
		}
	]
};
