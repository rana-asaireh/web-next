import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

/**
 * Returns the filter schema for candidate search list, matching the core business logic from Angular.
 * Follows the Next.js pattern: using SWR for lookups and aggregations-friendly structure.
 */
/* eslint-disable max-lines */
export const getCandidateListFilterSchema = ({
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
	const {
		internal_database,
		show_referred_candidates_from_candidate_side,
		show_unconfirmed_candidates,
		enable_internal_data_hub
	} = settings;

	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'registration_form',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'registration_form'}
		},
		...(show_referred_candidates_from_candidate_side
			? [
					{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'referred_by',
						placeholder: t('select'),
						multiselect: true,
						...commonFilterProps,
						options: () => [],
						filterConfig: {accordianLabel: 'referred_by'}
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'country',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'country'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'city',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'city'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'job_by_title',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'job_by_title'}
		},
		...(show_referred_candidates_from_candidate_side
			? [
					{
						inputType: INPUT_TYPE.TEXT,
						name: 'company_name',
						placeholder: t('enter'),
						isDebounced: true,
						filterConfig: {accordianLabel: 'company_name'}
					}
				]
			: []),
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'sector'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functional_area',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'functional_area'}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'years_of_experience',
			min: 0,
			max: 50,
			showRangeNumberInput: true,
			rangeNameFrom: 'years_of_experience_from',
			rangeNameTo: 'years_of_experience_to',
			filterConfig: {accordianLabel: 'years_of_experience'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'experience_level',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'experience_level'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'current_job_type',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'current_job_type'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'candidate_type',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'candidate_type'}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'last_month_salary',
			rangeNameFrom: 'last_month_salary_from',
			rangeNameTo: 'last_month_salary_to',
			min: 0,
			max: 50000,
			showRangeNumberInput: true,
			filterConfig: {accordianLabel: 'last_month_salary'}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'expected_monthly_salary',
			rangeNameFrom: 'expected_monthly_salary_from',
			rangeNameTo: 'expected_monthly_salary_to',
			min: 0,
			max: 50000,
			showRangeNumberInput: true,
			filterConfig: {accordianLabel: 'expected_monthly_salary'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'notice_period',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'notice_period'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'education',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'highest_education'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'university',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'universities'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'fields_of_study',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'field_of_study'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'language',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'languages'}
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'grading_system',
			options: [
				{
					id: '1',
					value: '4',
					label: '4'
				},
				{
					id: '2',
					value: '5',
					label: '5'
				},
				{
					id: '3',
					value: '7',
					label: '7'
				},
				{
					id: '4',
					value: '100',
					label: '100'
				}
			],
			filterConfig: {accordianLabel: 'grading_system'}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'education_grade',
			min: 0,
			max: 100,
			disabled: true,
			showRangeNumberInput: true,
			filterConfig: {
				accordianLabel: 'grading_system_range',
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.ENABLE_AND_SET_MAX_MIN,
						params: {affectingField: 'grading_system'}
					},
					{
						name: PRIMARY_FILTER_ACTIONS.RESET_FIELD,
						params: {affectingField: 'grading_system'}
					}
				]
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'nationality',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'nationality'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'visa_status',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'visa_status'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'gender',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'gender'}
		},
		{
			inputType: INPUT_TYPE.RANGE_SLIDER,
			name: 'age',
			min: 18,
			max: 100,
			showRangeNumberInput: true,
			filterConfig: {accordianLabel: 'age'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'marital_status',
			placeholder: t('select'),
			multiselect: true,
			...commonFilterProps,
			options: () => [],
			filterConfig: {accordianLabel: 'marital_status'}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'name'}
		},
		{
			inputType: INPUT_TYPE.PHONE,
			name: 'mobile_number',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'mobile_number'}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'email',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'email'}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'reference_id_number',
			placeholder: t('enter'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'reference_id_number'}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'last_active',
			placeholder: t('enter_last_active_in_days'),
			isDebounced: true,
			filterConfig: {accordianLabel: 'last_active'}
		},
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'other_search',
			options: [
				{
					id: 'profile_pic',
					label: t('profile_pic'),
					value: 'profile_pic'
				},
				{
					id: 'elevator_pitch',
					label: t('elevator_pitch'),
					value: 'elevator_pitch'
				},
				{
					id: 'driving_license',
					label: t('driving_license'),
					value: 'driving_license'
				},
				{
					id: 'blacklisted',
					label: t('blacklisted'),
					value: 'blacklisted'
				}
			],
			filterConfig: {accordianLabel: 'other'}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'status',
			placeholder: t('select'),
			multiselect: true,
			filterConfig: {accordianLabel: 'status'},
			...commonFilterProps,
			options: [
				{
					id: 'active_complete',
					value: 'active_complete',
					label: t('active_complete')
				},
				{
					id: 'active_incomplete',
					value: 'active_incomplete',
					label: t('active_incomplete')
				},
				...(show_unconfirmed_candidates
					? [
							{
								id: 'inactive',
								value: 'inactive',
								label: t('inactive')
							}
						]
					: []),
				...(internal_database
					? [
							{
								id: 'from_internal_database',
								value: 'from_internal_database',
								label: t('internal_database')
							}
						]
					: []),
				...(enable_internal_data_hub
					? [
							{
								id: 'from_internal_data_hub',
								value: 'from_internal_data_hub',
								label: t('internal_data_hub')
							}
						]
					: [])
			]
		},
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
