import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema, IKbTableHead, IKbTableRow, IKbTableBodyRow} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';
import {ReadonlyURLSearchParams} from 'next/navigation';

export interface Vacancies {
	value: number;
}

export interface IDashboardVacanciesAnalysisBucket {
	key?: string;
	key_as_string?: string;
	doc_count?: number;
	name: string;
	total?: number | Vacancies;
	filledVacancies?: Vacancies;
	unfilledVacancies?: Vacancies;
	totalVacancies?: Vacancies;
	// Legacy keys
	filled_vacancies?: number;
	unfilled_vacancies?: number;
	closed_vacancies?: number;
	open_vacancies?: number;
	translations?: Record<string, {name: string}>;
}

export type AllCitiesOrCountries = Omit<IDashboardVacanciesAnalysisBucket, 'name'> & {total: number | Vacancies};

export interface IDashboardVacanciesAnalysis {
	doc_count_error_upper_bound?: number;
	sum_other_doc_count?: number;
	buckets?: IDashboardVacanciesAnalysisBucket[];
	docs?: IDashboardVacanciesAnalysisBucket[];
	total_vacancies_by_country_city?:
		| IDashboardVacanciesAnalysisBucket[]
		| {total_vacancies_by_country_city?: IDashboardVacanciesAnalysisBucket[]};
	allCitiesOrCountries: AllCitiesOrCountries;
	years_dropdown?: string[];
	min_date?: string;
}

interface IFilledUnFilledVacancy {
	filledVacancies?: number;
	unFilledVacancies?: number;
}

export interface IFormatVacancyChartData extends IFilledUnFilledVacancy {
	countryName?: string;
}

export interface IDashboardChartLegend {
	label: string;
	backgroundColor: string;
}

export interface IUseDashboardVacanciesAnalytics {
	isLoading: boolean;
	direction: string;
	legends: IDashboardChartLegend[];
	chartData: IFormatVacancyChartData[] | undefined;
	segmentedSchema: IKbSegmentedControl;
	vacancyYearSchema: InputSchema;
	searchParams: ReadonlyURLSearchParams | null;
	watchedVacancyAnalysisType: string;
	watchedVacancyAnalysisYear: string;
	vacanciesAnalyticsPage: string;
}

export interface IUseDashboardVacancyAnalyticsDetailsData {
	isLoading: boolean;
	head: IKbTableHead;
	body: IKbTableBodyRow | undefined;
	pages: number;
	queryString: string;
	page: number;
}

export interface IDashboardVacancyDetails {
	dashboardVacancyAnalysisQueryString: string;
	getSegmentedCountryCitySchema: ({t}: {t: ITranslateFunction}) => IKbSegmentedControl;
	getVacancyYearSchema: () => InputSchema;
	formatChartData: ({
		chartsData
	}: {
		chartsData?: IDashboardVacanciesAnalysisBucket[];
	}) => IFormatVacancyChartData[] | undefined;
	getVacancyAnalysisLegends: ({t}: {t: ITranslateFunction}) => IDashboardChartLegend[];
	getVacancyAnalyticsTableDetailsHead: ({t}: {t: ITranslateFunction}) => IKbTableHead;
	getAllCountriesOrCitiesInfo: ({
		allCitiesOrCountries,
		page,
		t
	}: {
		t: ITranslateFunction;
		allCitiesOrCountries?: AllCitiesOrCountries;
		page: number;
	}) => IKbTableRow | undefined;

	getVacancyAnalyticsDetailsBody: ({
		buckets
	}: {
		buckets?: IDashboardVacanciesAnalysisBucket[];
	}) => IKbTableBodyRow | undefined;
	getFormattedAllCountriesOrCities: (
		allCitiesOrCountriesInfo: IKbTableRow | undefined
	) => IDashboardVacanciesAnalysisBucket;
	getApiQueryParamPage: ({
		searchParamsVacancyAnalysisType,
		watchedFieldsVacancyAnalysisType,
		searchParamsPage
	}: {
		searchParamsVacancyAnalysisType: string;
		watchedFieldsVacancyAnalysisType: string;
		searchParamsPage: number;
	}) => string;
	checkIfFormValuesAreDifferentFromQueryParams: ({
		vacancyAnalysisType,
		vacancyAnalysisYear,
		watchedFields
	}: {
		vacancyAnalysisType: string;
		vacancyAnalysisYear: string;
		watchedFields: FieldValues;
	}) => boolean;
}
