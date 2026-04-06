import {IDashboardFormData} from '@dashboard/_lib/models/dashboard.interface';

export const getDashboardDefaultValues = (): IDashboardFormData => {
	return {
		vacancyAnalysisType: 'country',
		vacancyAnalysisYear: 'all',
		timeFrameApplication: 'yearly',
		timeFrameLocation: 'yearly',
		yearlyApplication: '2026',
		yearlyLocation: '2026',
		locationType: 'country',
		posted_date: [null, null],
		country: [],
		city: []
	};
};
