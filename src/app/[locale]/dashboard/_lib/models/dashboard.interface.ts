export interface IDashboardFormData {
	timeFrameApplication?: string;
	timeFrameLocation?: string;
	dateToApplication?: string | Date;
	dateToLocation?: string | Date;
	dateFromApplication?: string | Date;
	dateFromLocation?: string | Date;
	yearlyLocation?: string;
	yearlyApplication?: string;
	vacancyAnalysisType?: string;
	vacancyAnalysisYear?: string;
	locationType?: string;
	jobStatus?: string;
}
