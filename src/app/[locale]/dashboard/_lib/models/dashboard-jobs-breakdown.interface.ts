export interface IDashboardJobBreakdown {
	total_published_jobs: number;
	cancelled_job: number;
	total_on_hold_count: number;
	total_number_of_vacancies: number;
	total_number_of_balance: number;
	total_number_of_requisitions: number;
	total_number_of_successful: number;
	total_number_of_transfer: number;
	total_number_of_sourcing: number;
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
