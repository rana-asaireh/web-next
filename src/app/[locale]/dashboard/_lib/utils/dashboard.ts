import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';

export const getDashboardDefaultValues = (): IDashboardFormData => {
	return {
		vacancyAnalysisType: 'country',
		vacancyAnalysisYear: 'all',
		timeFrameApplication: 'all',
		timeFrameLocation: 'all',
		locationType: 'country'
	};
};
