export interface IDashboardJobsVsApplications {
	total_number_of_views: number;
	avg_views_per_job_post: number;
	application_ratio: number;
	stats: IStat[];
	total: {
		job_applications: number;
		avg: number;
	};
	max_docs: {
		job_post: number;
		job_applications: number;
	};
	years_dropdown?: string[];
	min_date?: string;
	jobs_vs_applications?: IDashboardJobsVsApplications;
}

export interface IStat {
	key_as_string: string;
	job_post: number;
	job_application: number;
	key: number;
}

export interface IApplicationsStatsChartData {
	jobs?: number;
	applicationsVsJobs?: string;
	applications?: number;
}
