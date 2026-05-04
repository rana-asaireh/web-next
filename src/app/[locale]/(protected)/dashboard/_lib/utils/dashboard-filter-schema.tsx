import {IconDownload} from '@tabler/icons-react';
import dayjs from 'dayjs';
import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {IKbButton, IKbOption, InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {buildLookupUrl, getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {LOOKUP_LINKS, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {LOOKUPS} from '@settings/_lib/constants/lookups.constant';

export const getDashboardReportButtonSchema = ({t}: {t: ITranslateFunction}): IKbButton => {
	return {
		label: t('export'),
		fullWidth: false,
		size: 'lg',
		leftSection: <IconDownload size={18} />
	};
};

const todayDate = dayjs(new Date()).utc(true).toDate();

export const getDashboardFilterFormBaseSchema = ({
	t,
	lookupType = 'job_post'
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		{
			name: 'posted_date',
			placeholder: t('date'),
			inputType: INPUT_TYPE.DATE_PICKER,
			type: 'range',
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date'
			}
		},
		{
			name: 'country',
			placeholder: t('country'),
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'country'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'city',
			placeholder: t('city'),
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'country',
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'city'
			}
		},
		{
			name: 'sector',
			placeholder: t('sector'),
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			lookup: {
				key: LOOKUP_LINKS.SECTORS,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'sector'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'functional_area',
			placeholder: t('functional_area'),
			lookup: {
				key: LOOKUP_LINKS.FUNCTIONAL_AREAS,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'functional_area'
			}
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			SWRConfig,
			name: 'job_type',
			placeholder: t('job_type'),
			lookup: {
				key: LOOKUP_LINKS.JOB_TYPES,
				type: lookupType
			},
			filterConfig: {
				accordianLabel: 'job_type'
			}
		}
	];
};

export const getAnalyticsFilterFormSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => {
	return [
		{
			name: 'posted_from',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'posted_to'}
					}
				]
			}
		},
		{
			name: 'posted_to',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'posted_from'}
					}
				]
			}
		},
		{
			name: 'country',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.COUNTRIES,
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}) => getLookupOptions({data, lookupType: 'job_post', locale}),
			filterConfig: {
				accordianLabel: 'country'
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'city',
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.CITIES,
					listOrder: 'job_post:asc'
				}),
				affectingFieldKey: 'country'
			},
			options: ({data}) => getLookupOptions({data, lookupType: 'job_post', locale}),
			filterConfig: {
				accordianLabel: 'city'
			}
		},
		{
			name: 'sector',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.SECTORS,
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}) => getLookupOptions({data, lookupType: 'job_post', locale}),
			filterConfig: {
				accordianLabel: 'sector'
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'functional_area',
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: 'functional-areas',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}) => getLookupOptions({data, lookupType: 'job_post', locale}),
			filterConfig: {
				accordianLabel: 'functional_area'
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'job_type',
			placeholder: t('select'),
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: 'job-types',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}) => getLookupOptions({data, lookupType: 'job_post', locale}),
			filterConfig: {
				accordianLabel: 'job_type'
			}
		},
		{
			name: 'job_recruiter',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS_BY_ROLE({status: 'active'})
			},
			options: ({data}): IKbOption[] => {
				const users = (data as {_id: number | string; full_name: string}[]) || [];

				return users.map((user) => ({
					id: user._id,
					value: user._id,
					label: user.full_name || ''
				}));
			},
			filterConfig: {
				accordianLabel: 'recruiter_name'
			}
		},
		{
			name: 'by_user',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_USERS
			},
			options: ({data}): IKbOption[] => {
				const users = (data as {_id: number | string; full_name: string}[]) || [];

				return users.map((user) => ({
					id: user._id,
					value: user._id,
					label: user.full_name || ''
				}));
			},
			filterConfig: {
				accordianLabel: 'by_user'
			}
		},
		{
			name: 'job_status',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: JOBS_API_LINKS.JOB_STATUS
			},
			options: ({data}): IKbOption[] => {
				const statuses = (data as Array<ITranslatedEntity>) || [];

				return statuses.map((status) => {
					const {_id} = status;

					return {id: _id, value: _id, label: getFieldTranslation({field: status, locale})};
				});
			},
			filterConfig: {
				accordianLabel: 'job_status'
			}
		},
		{
			name: 'job_post',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST
			},
			options: ({data}): IKbOption[] => {
				const jobs = (data as Array<ITranslatedEntity>) || [];

				return jobs.map((job) => {
					const {_id} = job;

					return {
						id: _id,
						value: _id,
						label: getFieldTranslation({field: job, translationKey: 'job_title', locale})
					};
				});
			},
			filterConfig: {
				accordianLabel: 'job_title'
			}
		},
		{
			name: 'org_structure',
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES
			},
			options: ({data}): IKbOption[] => {
				const orgs = (data as Array<ITranslatedEntity>) || [];

				return orgs.map((org) => {
					const {_id} = org;

					return {id: _id, value: _id, label: getFieldTranslation({field: org, locale})};
				});
			},
			filterConfig: {
				accordianLabel: 'org_structure'
			}
		}
	];
};

export const getDashboardFilterFormSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [...getDashboardFilterFormBaseSchema({t, lookupType})];
};
