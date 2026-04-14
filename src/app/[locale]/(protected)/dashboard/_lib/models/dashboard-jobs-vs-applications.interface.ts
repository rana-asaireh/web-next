export interface IDashboardJobsVsApplications {
	totalNumberOfViews: string;
	avgViewsPerJobPost: string;
	applicationRatio: string;
	stats: IStat[];
	total: ITotal;
	maxDocs: IMaxDocs;
	minDate: string;
	yearsDropdown: string[];
}

export interface IStat {
	keyAsString: string;
	jobPost: string;
	jobApplication: string;
	key: string;
}

interface ITotal {
	jobPosts: string;
	jobApplications: string;
	avg: string;
}

interface IMaxDocs {
	jobPosts: string;
	jobApplications: string;
}

export interface IApplicationsStatsChartData {
	jobs?: string;
	applicationsVsJobs?: string;
	applications?: string;
}
