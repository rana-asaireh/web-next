import {IDashboardVacanciesAnalysisBucket, IVacancies} from './dashboard-vacancies-analytics-wrapper.interface';

export type RawApiData = Record<string, unknown>;

export type DropdownItem = string | Record<string, unknown>;

export type DropdownApiData = DropdownItem[] | {docs?: DropdownItem[]};

export type FunnelAnalyticsType = 'funnel' | 'process' | 'metrics';

export type AllCitiesOrCountries = Omit<IDashboardVacanciesAnalysisBucket, 'name'> & {total: number | IVacancies};

export type CardColor = 'blue' | 'yellow' | 'red';

export type UrlSearchParamsInput = Iterable<[string, string]> | null;
