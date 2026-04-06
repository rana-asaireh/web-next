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
		}
	]
};
