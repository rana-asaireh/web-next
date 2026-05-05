import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';

export interface IDashboardByLocations {
	minDate: string;
	yearsDropdown: string[];
	city?: IDashboardLocation[];
	country?: IDashboardLocation[];
	total: number;
}

export interface IDashboardLocation {
	key: string;
	doc_count: number;
	name: string;
}

export interface IUseDashboardJobsByLocationsResponse {
	jobsByLocationData?: IDashboardByLocations;
	jobsByLocationsHeaderInputData?: IDashboardFilterByTimeDefaultInputData;
	isLoading: boolean;
	isFilterByCountry: boolean;
}
