import {IconFileSpreadsheet} from '@tabler/icons-react';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType, LookupsValues} from '@settings/_lib/models/lookups.type';

export const getRecentRegistrationsFilterSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'recent_reg_education',
			placeholder: t('education'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: false,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_seeker' as LookupsType,
					lookupValue: 'educational-levels' as LookupsValues,
					listOrder: 'job_seeker:asc'
				})
			},
			options: (params) =>
				getLookupOptions({
					...params,
					lookupType: 'job_seeker' as LookupsType,
					locale
				}),
			size: 'md'
		},
		{
			name: 'recent_reg_date_from',
			placeholder: t('from'),
			inputType: INPUT_TYPE.DATE_PICKER,
			size: 'md',
			outputDateFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'recent_reg_date_to',
			placeholder: t('to'),
			inputType: INPUT_TYPE.DATE_PICKER,
			size: 'md',
			outputDateFormatPattern: 'YYYY-MM-DD'
		},
		{
			name: 'recent_reg_nationality',
			placeholder: t('nationality'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_seeker' as LookupsType,
					lookupValue: 'countries' as LookupsValues,
					listOrder: 'job_seeker:asc'
				})
			},
			options: (params) =>
				getLookupOptions({
					...params,
					lookupType: 'job_seeker' as LookupsType,
					locale
				}),
			size: 'md'
		},
		{
			name: 'recent_reg_country',
			placeholder: t('country'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_seeker' as LookupsType,
					lookupValue: 'countries' as LookupsValues,
					listOrder: 'job_seeker:asc'
				})
			},
			options: (params) =>
				getLookupOptions({
					...params,
					lookupType: 'job_seeker' as LookupsType,
					locale
				}),
			size: 'md'
		},
		{
			name: 'recent_reg_city',
			placeholder: t('city'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: 'job_seeker' as LookupsType,
					lookupValue: 'cities' as LookupsValues,
					listOrder: 'job_seeker:asc'
				}),
				affectingFieldKey: 'recent_reg_country'
			},
			options: (params) =>
				getLookupOptions({
					...params,
					lookupType: 'job_seeker' as LookupsType,
					locale
				}),
			size: 'md'
		}
	];
};

export const getRecentRegistrationsExportButtonSchema = ({t}: {t: ITranslateFunction}): IKbButton => {
	return {
		label: t('export'),
		fullWidth: false,
		leftSection: <IconFileSpreadsheet size={16} />
	};
};
