import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';

/**
 * Returns the filter schema for agency shared applications list
 * Based on Angular agencySharedApplicationsSchema
 *
 * @param t - Translation function
 * @returns Array of InputSchema for filters
 */
export const getAgencySharedApplicationsFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => [
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'registration_form',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'registration_form',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'country',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'country',
			isFilterInput: true
		}
	},
	{
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'city',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'city',
			isFilterInput: true
		}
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
		validations: [{rule: 'email'}],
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
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'gender',
		placeholder: t('select'),
		multiselect: true,
		SWRConfig,
		options: () => [],
		filterConfig: {
			accordianLabel: 'gender',
			isFilterInput: true
		}
	}
];
