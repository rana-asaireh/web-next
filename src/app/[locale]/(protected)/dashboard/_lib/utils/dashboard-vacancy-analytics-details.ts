import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema, IKbTableHead, IKbTableRow, IKbTableBodyRow} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	AllCitiesOrCountries,
	IDashboardVacanciesAnalysisBucket,
	IDashboardChartLegend,
	IFormatVacancyChartData,
	Vacancies
} from '@dashboard/_lib/models/dashboard-vacancies-analytics-wrapper.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {FieldValues} from 'react-hook-form';

export const getSegmentedCountryCitySchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
	return {
		name: 'vacancy_analysis_type',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('country'),
				value: 'country'
			},
			{
				label: t('city'),
				value: 'city'
			}
		]
	};
};
export const getVacancyYearSchema = (yearsDropdown?: string[]): InputSchema => {
	const yearsOptions = yearsDropdown?.map((year) => ({id: year, label: year, value: year})) ?? [];

	return {
		options: () => yearsOptions,
		name: 'vacancy_analysis_year',
		inputType: INPUT_TYPE.DROPDOWN,
		SWRConfig,
		searchable: false,
		clearable: false,
		size: 'md'
	};
};

export const formatVacancyChartData = ({
	chartsData,
	locale
}: {
	chartsData?: IDashboardVacanciesAnalysisBucket[];
	locale: string;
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

export const getVacancyAnalyticsTableDetailsHead = ({
	t,
	vacancy_analysis_type
}: {
	t: ITranslateFunction;
	vacancy_analysis_type: string;
}): IKbTableHead => {
	const isSegmentedControlValueEqualCountry = vacancy_analysis_type === 'country';

	return [
		{
			key: 'name',
			value: isSegmentedControlValueEqualCountry ? t('country_name') : t('city_name')
		},
		{key: 'filledVacancies', value: t('filled_vacancies')},
		{key: 'unfilledVacancies', value: t('un_filled_vacancies')}
	];
};

export const getVacancyAnalysisLegends = ({t}: {t: ITranslateFunction}): IDashboardChartLegend[] => {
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

export const getAllCountriesAndCitiesName = ({
	t,
	vacancy_analysis_type
}: {
	t: ITranslateFunction;
	vacancy_analysis_type: string;
}): string => {
	return vacancy_analysis_type === 'country' ? t('all_countries') : t('all_cities');
};

export const getAllCountriesOrCitiesInfo = ({
	allCitiesOrCountries,
	t,
	vacancy_analysis_type
}: {
	t: ITranslateFunction;
	allCitiesOrCountries?: AllCitiesOrCountries;
	vacancy_analysis_type: string;
}): IKbTableRow | undefined => {
	const allCountriesAndCitiesName = getAllCountriesAndCitiesName({
		t,
		vacancy_analysis_type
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

export const getVacancyAnalyticsDetailsBody = ({
	buckets,
	locale
}: {
	buckets?: IDashboardVacanciesAnalysisBucket[];
	locale: string;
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

export const getFormattedAllCountriesOrCities = (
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

export const resolveVacancyAnalyticsPageNumber = ({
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

export const checkIfFormValuesAreDifferentFromQueryParams = ({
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
