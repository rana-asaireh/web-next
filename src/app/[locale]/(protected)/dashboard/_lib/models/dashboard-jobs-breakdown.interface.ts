export interface IDashboardJobBreakdown {
	jobsAgeing: IJobsAgeing;
	jobsBreakdown: {
		allJobs: string;
		expiredJobs: string;
		publishedJobs: string;
	};
	publishedBreakdowns: {
		filledVacancies: string;
		unfilledVacancies: string;
		totalVacancies: string;
	};
	expiredBreakdowns: {
		filledVacancies: string;
		unfilledVacancies: string;
		totalVacancies: string;
	};
}

export interface IJobsAgeing {
	fromTenDays: number;
	fromTwentyDays: number;
	fromThirtyDays: number;
	olderThanThirtyDays: number;
}
