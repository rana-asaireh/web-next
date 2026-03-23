import {ITranslateFunction} from '@bloovo/web-core/models';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';

export const getCandidateListAdditionalFilterSchema = ({
	t,
	settings
}: {
	t: ITranslateFunction;
	settings: IWebsiteSettings;
}): InputSchema[] => {
	const commonFilterProps = {
		SWRConfig,
		isFilterInput: true
	};
	const {internal_database} = settings;

	return [
		...(internal_database
			? [
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'current_project',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'current_project'}
					},
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'latest_position',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'latest_position'}
					},
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'grade',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'grade'}
					},
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'latest_key_talent',
						placeholder: t('select'),
						multiselect: true,
						...commonFilterProps,
						options: () => [],
						filterConfig: {accordianLabel: 'latest_key_talent'}
					},
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'performance_result',
						placeholder: t('select'),
						multiselect: true,
						...commonFilterProps,
						options: () => [],
						filterConfig: {accordianLabel: 'performance_result'}
					},
					{
						inputType: INPUT_TYPE.RANGE_SLIDER,
						name: 'base_salary',
						rangeNameFrom: 'base_salary_from',
						rangeNameTo: 'base_salary_to',
						min: 0,
						max: 50000,
						showRangeNumberInput: true,
						filterConfig: {accordianLabel: 'base_salary'}
					},
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'recommendation',
						placeholder: t('select'),
						multiselect: true,
						filterConfig: {accordianLabel: 'recommendation'},
						...commonFilterProps,
						options: [
							{
								id: '1',
								value: 'yes',
								label: t('yes')
							},
							{
								id: '2',
								value: 'no',
								label: t('no')
							}
						]
					},
					{
						inputType: INPUT_TYPE.DATE_PICKER,
						name: 'demob_date_from',
						placeholder: t('select'),
						outputDateFormatPattern: 'YYYY-MM-DD',
						filterConfig: {
							accordianLabel: 'demob_date_from',
							isFilterInput: true,
							actions: [
								{
									name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
									params: {affectingField: 'demob_date_to'}
								}
							]
						}
					},
					{
						inputType: INPUT_TYPE.DATE_PICKER,
						name: 'demob_date_to',
						placeholder: t('select'),
						outputDateFormatPattern: 'YYYY-MM-DD',
						filterConfig: {
							accordianLabel: 'demob_date_to',
							isFilterInput: true,
							actions: [
								{
									name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
									params: {affectingField: 'demob_date_from'}
								}
							]
						}
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'graduation_date_from',
			placeholder: t('select'),
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {
				accordianLabel: 'graduation_date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'graduation_date_to'}
					}
				]
			}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'graduation_date_to',
			placeholder: t('select'),
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {
				accordianLabel: 'graduation_date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'graduation_date_from'}
					}
				]
			}
		},

		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'registration_date_from',
			placeholder: t('select'),
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {
				accordianLabel: 'registration_date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'registration_date_to'}
					}
				]
			}
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'registration_date_to',
			placeholder: t('select'),
			outputDateFormatPattern: 'YYYY-MM-DD',
			filterConfig: {
				accordianLabel: 'registration_date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'registration_date_from'}
					}
				]
			}
		},
		...(internal_database
			? [
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'performance_measurement_from',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'performance_measurement_from'}
					},
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'performance_measurement_to',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'performance_measurement_to'}
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'agency',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'agencies'}
		}
	];
};
