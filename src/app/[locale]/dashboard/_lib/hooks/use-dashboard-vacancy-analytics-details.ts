import {
	AllCitiesOrCountries,
	IDashboardVacanciesAnalysisBucket,
	IDashboardChartLegend,
	IDashboardVacancyDetails,
	IFormatVacancyChartData,
	Vacancies
} from '../models/dashboard-vacancies-analytics-wrapper.interface';
import {FieldValues, useFormContext} from 'react-hook-form';
import {
	getSegmentedCountryCitySchema,
	getVacancyYearSchema
} from '@dashboard/_lib/utils/dashboard-vacancy-analytics-details';
import {useSearchParams} from 'next/navigation';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbTableHead, IKbTableRow, IKbTableBodyRow} from '@bloovo/web-core/ui';
import {excludeKeysFormSearchParams, getFieldTranslation} from '@bloovo/web-core/utils';
import {useWatch} from 'react-hook-form';
import {useDashboardLocale} from '@dashboard/_lib/hooks/use-dashboard-locale';

const useDashboardVacancyDetails = (): IDashboardVacancyDetails => {
	const {control} = useFormContext() || {};
	const locale = useDashboardLocale();
	const searchParams = useSearchParams();

	const vacancy_analysis_type = useWatch({
		control,
		name: 'vacancy_analysis_type'
	}) as string;
	const vacancy_analysis_year = useWatch({
		control,
		name: 'vacancy_analysis_year'
	}) as string;

	const searchParamsExcluded = excludeKeysFormSearchParams({
		searchParams,
		excludedKeys: [
			'timeFrame',
			'dateFrom',
			'dateTo',
			'yearly',
			'vacancy_analysis_type',
			'vacancy_analysis_year',
			'page'
		]
	});

	const queryParamsObj: Record<string, string> = {
		...searchParamsExcluded,
		vacancy_analysis_type: vacancy_analysis_type,
		...(vacancy_analysis_year && {vacancy_analysis_year})
	};

	const dashboardVacancyAnalysisQueryString = new URLSearchParams(queryParamsObj).toString();

	const formatChartData = ({
		chartsData
	}: {
		chartsData?: IDashboardVacanciesAnalysisBucket[];
	}): IFormatVacancyChartData[] | undefined => {
		return chartsData?.map((item: IDashboardVacanciesAnalysisBucket) => {
			const label = item.key_as_string || getFieldTranslation({field: item, locale}) || item.key;

			return {
				countryName: label || '',
				filledVacancies: Number(
					(item.filledVacancies as Vacancies)?.value ?? item.filled_vacancies ?? item.closed_vacancies ?? 0
				),
				unFilledVacancies: Number(
					(item.unfilledVacancies as Vacancies)?.value ?? item.unfilled_vacancies ?? item.open_vacancies ?? 0
				)
			};
		});
	};

	function getVacancyAnalyticsTableDetailsHead({t}: {t: ITranslateFunction}): IKbTableHead {
		const isSegmentedControlValueEqualCountry = vacancy_analysis_type === 'country';

		return [
			{
				key: 'name',
				value: isSegmentedControlValueEqualCountry ? t('country_name') : t('city_name')
			},

			{key: 'filledVacancies', value: t('filled_vacancies')},
			{key: 'unfilledVacancies', value: t('un_filled_vacancies')}
		];
	}

	const getVacancyAnalysisLegends = ({t}: {t: ITranslateFunction}): IDashboardChartLegend[] => {
		return [
			{
				label: t('filled_vacancies'),
				backgroundColor: 'primary'
			},
			{
				label: t('un_filled_vacancies'),
				backgroundColor: 'primary.3'
			}
		];
	};

	const getAllCountriesAndCitiesName = ({t}: {t: ITranslateFunction}): string => {
		return vacancy_analysis_type === 'country' ? t('all_countries') : t('all_cities');
	};

	const getAllCountriesOrCitiesInfo = ({
		allCitiesOrCountries,
		t
	}: {
		t: ITranslateFunction;
		allCitiesOrCountries?: AllCitiesOrCountries;
	}): IKbTableRow | undefined => {
		const allCountriesAndCitiesName = getAllCountriesAndCitiesName({
			t
		});
		const totalValue = (allCitiesOrCountries?.total as Vacancies)?.value ?? (allCitiesOrCountries?.total as number);
		const shouldAddAllCountriesOrCities = !!totalValue;

		return shouldAddAllCountriesOrCities
			? [
					{key: 'name', value: allCountriesAndCitiesName},
					{
						key: 'filledVacancies',
						value:
							(allCitiesOrCountries?.filledVacancies as Vacancies)?.value ??
							allCitiesOrCountries?.filledVacancies ??
							allCitiesOrCountries?.closed_vacancies
					},
					{
						key: 'unfilledVacancies',
						value:
							(allCitiesOrCountries?.unfilledVacancies as Vacancies)?.value ??
							allCitiesOrCountries?.unfilledVacancies ??
							allCitiesOrCountries?.open_vacancies
					}
				]
			: undefined;
	};

	const getVacancyAnalyticsDetailsBody = ({
		buckets
	}: {
		buckets?: IDashboardVacanciesAnalysisBucket[];
	}): IKbTableBodyRow | undefined => {
		return buckets?.map((item) => {
			const label = item.key_as_string || item.translations?.[locale]?.name || item.name || item.key;

			return [
				{key: 'name', value: label || ''},
				{key: 'filledVacancies', value: (item.filledVacancies as Vacancies)?.value ?? 0},
				{key: 'unfilledVacancies', value: (item.unfilledVacancies as Vacancies)?.value ?? 0}
			];
		});
	};

	const getFormattedAllCountriesOrCities = (
		allCitiesOrCountriesInfo: IKbTableRow | undefined
	): IDashboardVacanciesAnalysisBucket => {
		const allCountryOrCityName = allCitiesOrCountriesInfo?.[0]?.value as string;
		const allCountryOrCityFilledVacancies = allCitiesOrCountriesInfo?.[1]?.value as number;
		const allCountryOrCityUnFilledVacancies = allCitiesOrCountriesInfo?.[2]?.value as number;

		return {
			name: allCountryOrCityName || '',
			filledVacancies: {value: allCountryOrCityFilledVacancies || 0},
			unfilledVacancies: {
				value: allCountryOrCityUnFilledVacancies || 0
			}
		};
	};

	const getApiQueryParamPage = ({
		searchParams_vacancy_analysis_type,
		watchedFields_vacancy_analysis_type,
		searchParamsPage
	}: {
		searchParams_vacancy_analysis_type: string;
		watchedFields_vacancy_analysis_type: string;
		searchParamsPage: number;
	}): string => {
		// When Segmented Value is changed from country to city or vice versa page should be reset to 1.
		const isSegmentedValueChanged = searchParams_vacancy_analysis_type !== watchedFields_vacancy_analysis_type;

		return isSegmentedValueChanged ? `1` : `${searchParamsPage}` || '1';
	};

	const checkIfFormValuesAreDifferentFromQueryParams = ({
		vacancy_analysis_type,
		vacancy_analysis_year,
		watchedFields
	}: {
		vacancy_analysis_type: string;
		vacancy_analysis_year: string;
		watchedFields: FieldValues;
	}): boolean =>
		!!vacancy_analysis_type &&
		!!vacancy_analysis_year &&
		(vacancy_analysis_type !== watchedFields.vacancy_analysis_type ||
			vacancy_analysis_year !== watchedFields.vacancy_analysis_year);

	return {
		dashboardVacancyAnalysisQueryString,
		getSegmentedCountryCitySchema,
		getVacancyYearSchema,
		formatChartData,
		getVacancyAnalysisLegends,
		getVacancyAnalyticsTableDetailsHead,
		getAllCountriesOrCitiesInfo,
		getVacancyAnalyticsDetailsBody,
		getFormattedAllCountriesOrCities,
		getApiQueryParamPage,
		checkIfFormValuesAreDifferentFromQueryParams
	};
};
export default useDashboardVacancyDetails;
