import {ITranslateFunction} from '@core/models/translation.interface';
import {
	AllCitiesOrCountries,
	IDashboardVacanciesAnalysisBucket,
	IDashboardChartLegend,
	IDashboardVacancyDetails,
	IFormatVacancyChartData
} from '@locale/dashboard/_lib/models/dashboard-vacacnies-analytics-wrapper.interface';
import {FieldValues, useFormContext} from 'react-hook-form';
import {
	getSegmentedCountryCitySchema,
	getVacancyYearSchema
} from '@dashboard/_lib/utils/dasboard-vacancy-analytics-details';
import {infoColorsArray} from '@core/ui/theme/constants';
import {useSearchParams} from 'next/navigation';
import {
	IJbTableBodyRow,
	IJbTableHead,
	IJbTableRow
} from '@/core/ui/components/jb-table/models/jb-table.interface';

const useDashboardVacancyDetails = (): IDashboardVacancyDetails => {
	const {watch} = useFormContext() || {};
	const [vacancyAnalysisType, vacancyAnalysisYear] = watch([
		'vacancyAnalysisType',
		'vacancyAnalysisYear'
	]);

	const searchParams = useSearchParams();

	const dashboardVacancyAnalysisQueryString = new URLSearchParams({
		...Object.fromEntries(searchParams),
		vacancyAnalysisType,
		vacancyAnalysisYear
	}).toString();

	const formatChartData = ({
		chartsData
	}: {
		chartsData?: IDashboardVacanciesAnalysisBucket[];
	}): IFormatVacancyChartData[] | undefined => {
		return chartsData?.map((chartsData) => {
			return {
				countryName: chartsData.name,
				filledVacancies: chartsData?.filledVacancies?.value,
				unFilledVacancies: chartsData?.unfilledVacancies?.value
			};
		});
	};

	function getVacancyAnalyticsTableDetailsHead({
		t
	}: {
		t: ITranslateFunction;
	}): IJbTableHead {
		const isSegmentedControlValueEqualCountry =
			vacancyAnalysisType === 'country';

		return [
			{
				key: 'name',
				value: isSegmentedControlValueEqualCountry
					? t('country_name')
					: t('city_name')
			},

			{key: 'filledVacancies', value: t('filled_vacancies')},
			{key: 'unfilledVacancies', value: t('un_filled_vacancies')}
		];
	}

	const getVacancyAnalysisLegends = ({
		t
	}: {
		t: ITranslateFunction;
	}): IDashboardChartLegend[] => {
		return [
			{
				label: t('filled_vacancies'),
				backgroundColor: infoColorsArray[5]
			},
			{
				label: t('un_filled_vacancies'),
				backgroundColor: infoColorsArray[1]
			}
		];
	};

	const getAllCountriesAndCitiesName = ({
		t
	}: {
		t: ITranslateFunction;
	}): string => {
		return vacancyAnalysisType === 'country'
			? t('all_countries')
			: t('all_cities');
	};

	const getAllCountriesOrCitiesInfo = ({
		allCitiesOrCountries,
		t
	}: {
		t: ITranslateFunction;
		allCitiesOrCountries?: AllCitiesOrCountries;
	}): IJbTableRow | undefined => {
		const allCountriesAndCitiesName = getAllCountriesAndCitiesName({
			t
		});
		const shouldAddAllCountriesOrCities =
			!!allCitiesOrCountries?.total.value;

		return shouldAddAllCountriesOrCities
			? [
				{key: 'name', value: allCountriesAndCitiesName},
				{
					key: 'filledVacancies',
					value: allCitiesOrCountries?.filledVacancies?.value
				},
				{
					key: 'unfilledVacancies',
					value: allCitiesOrCountries?.unfilledVacancies?.value
				}
			]
			: undefined;
	};

	const getVacancyAnalyticsDetailsBody = ({
		buckets
	}: {
		buckets?: IDashboardVacanciesAnalysisBucket[];
	}): IJbTableBodyRow | undefined => {
		return buckets?.map(({name, filledVacancies, unfilledVacancies}) => {
			return [
				{key: 'name', value: name},
				{key: 'filledVacancies', value: filledVacancies?.value},
				{key: 'unfilledVacancies', value: unfilledVacancies?.value}
			];
		});
	};

	const getFormattedAllCountriesOrCities = (
		allCitiesOrCountriesInfo: IJbTableRow | undefined
	): IDashboardVacanciesAnalysisBucket => {
		const allCountryOrCityName = allCitiesOrCountriesInfo?.[0]
			?.value as string;
		const allCountryOrCityFilledVacancies = allCitiesOrCountriesInfo?.[1]
			?.value as number;
		const allCountryOrCityUnFilledVacancies = allCitiesOrCountriesInfo?.[2]
			?.value as number;

		return {
			name: allCountryOrCityName || '',
			filledVacancies: {value: allCountryOrCityFilledVacancies || 0},
			unfilledVacancies: {
				value: allCountryOrCityUnFilledVacancies || 0
			}
		};
	};

	const getApiQueryParamPage = ({
		searchParamsVacancyAnalysisType,
		watchedFieldsVacancyAnalysisType,
		searchParamsPage
	}: {
		searchParamsVacancyAnalysisType: string;
		watchedFieldsVacancyAnalysisType: string;
		searchParamsPage: number;
	}): string => {
		// When Segmented Value is changed from country to city or vice versa page should be reset to 1.
		const isSegmentedValueChanged =
			searchParamsVacancyAnalysisType !==
			watchedFieldsVacancyAnalysisType;

		return isSegmentedValueChanged ? `1` : `${searchParamsPage}` || '1';
	};

	const checkIfFormValuesAreDifferentFromQueryParams = ({
		vacancyAnalysisType,
		vacancyAnalysisYear,
		watchedFields
	}: {
		vacancyAnalysisType: string;
		vacancyAnalysisYear: string;
		watchedFields: FieldValues;
	}): boolean =>
		!!vacancyAnalysisType &&
		!!vacancyAnalysisYear &&
		(vacancyAnalysisType !== watchedFields.vacancyAnalysisType ||
			vacancyAnalysisYear !== watchedFields.vacancyAnalysisYear);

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
