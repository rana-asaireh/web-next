import {Override, ITranslateFunction} from '@bloovo/web-core/models';
import {
	IKbSegmentedControl,
	InputSchema,
	IKbTableHead,
	IKbTableRow,
	IKbTableBodyRow
} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

interface Vacancies {
	value: number;
}

export interface IDashboardVacanciesAnalysisBucket
	extends Override<
		IFilledUnFilledVacancy,
		{
			filledVacancies?: Vacancies;
			unfilledVacancies?: Vacancies;
		}
	> {
	key?: string;
	doc_count?: number;
	name: string;
	totalVacancies?: Vacancies;
}

export type AllCitiesOrCountries = Omit<
	IDashboardVacanciesAnalysisBucket,
	'name'
> & {total: Vacancies};

export interface IDashboardVacanciesAnalysis {
	doc_count_error_upper_bound: number;
	sum_other_doc_count: number;
	buckets: IDashboardVacanciesAnalysisBucket[];
	allCitiesOrCountries: AllCitiesOrCountries;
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

export interface IDashboardVacancyDetails {
	dashboardVacancyAnalysisQueryString: string;
	getSegmentedCountryCitySchema: ({
		t
	}: {
		t: ITranslateFunction;
	}) => IKbSegmentedControl;
	getVacancyYearSchema: ({
		options,
		t
	}: {
		options?: string[];
		t: ITranslateFunction;
	}) => InputSchema;
	formatChartData: ({
		chartsData
	}: {
		chartsData?: IDashboardVacanciesAnalysisBucket[];
	}) => IFormatVacancyChartData[] | undefined;
	getVacancyAnalysisLegends: ({
		t
	}: {
		t: ITranslateFunction;
	}) => IDashboardChartLegend[];
	getVacancyAnalyticsTableDetailsHead: ({
		t
	}: {
		t: ITranslateFunction;
	}) => IKbTableHead;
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
