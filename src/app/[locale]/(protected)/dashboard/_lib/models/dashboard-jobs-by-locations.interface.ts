import {IDashboardFilterByTimeDefaultInputData} from '@dashboard/_lib/models/dashboard-filter-by-time-period.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export interface IDashboardByLocations {
	min_date: string;
	years_dropdown: string[];
	city?: {
		buckets: IDashboardLocation[];
	};
	country?: {
		buckets: IDashboardLocation[];
	};
	jobs_by_country?: IDashboardLocation[];
	jobs_by_country_total_count?: number;
	total: number | {value: number};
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
	totalCount: number;
}

export interface IDashboardJobsByLocationsFilterByProps {
	t: ITranslateFunction;
	total: number;
	isLoading: boolean;
	isFilterByCountry: boolean;
}

export interface IDashboardJobsByLocationsChartProps {
	t: ITranslateFunction;
	isFilterByCountry: boolean;
	jobsByLocationData: IDashboardByLocations;
}
