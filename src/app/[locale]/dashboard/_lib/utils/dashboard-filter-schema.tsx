import {IconDownload} from '@tabler/icons-react';
import dayjs from 'dayjs';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {IKbButton, IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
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
			placeholder: t('date_from'),
			inputType: INPUT_TYPE.DATE_PICKER,
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date_from'
			}
		},
		{
			name: 'posted_to',
			placeholder: t('date_to'),
			inputType: INPUT_TYPE.DATE_PICKER,
			maxDate: todayDate,
			filterConfig: {
				accordianLabel: 'date_to'
			}
		},
		{
			name: 'country',
			placeholder: t('country'),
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
			placeholder: t('city'),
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
			placeholder: t('sector'),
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
			placeholder: t('functional_area'),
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
			placeholder: t('job_type'),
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
			placeholder: t('recruiter_name'),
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
			placeholder: t('by_user'),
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
			placeholder: t('job_status'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			searchable: true,
			clearable: true,
			dropdownConfig: {
				api: '/job-post/statuses'
			},
			options: ({data}): IKbOption[] => {
				const statuses = (data as Array<{_id: string; name: string}>) || [];

				return statuses.map((status) => ({
					id: status._id,
					value: status._id,
					label: status.name
				}));
			},
			filterConfig: {
				accordianLabel: 'job_status'
			}
		},
		{
			name: 'job_post',
			placeholder: t('job_title'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: JOB_TEMPLATES_LINKS.JOB_TEMPLATES_LIST
			},
			options: ({data}): IKbOption[] => {
				const jobs =
					(data as Array<{
						_id: string;
						job_title: string;
						translations?: Record<string, {job_title: string}>;
					}>) || [];

				return jobs.map((job) => ({
					id: job._id,
					value: job._id,
					label:
						getFieldTranslation({
							field: job,
							translationKey: 'job_title',
							locale
						}) || job.job_title
				}));
			},
			filterConfig: {
				accordianLabel: 'job_title'
			}
		},
		{
			name: 'org_structure',
			placeholder: t('org_structure'),
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			multiselect: true,
			searchable: true,
			dropdownConfig: {
				api: ADMIN_USERS_APIS.GET_ORG_STRUCTURES
			},
			options: ({data}): IKbOption[] => {
				const orgs =
					(data as Array<{_id: string; name: string; translations?: Record<string, {name: string}>}>) || [];

				return orgs.map((org) => ({
					id: org._id,
					value: org._id,
					label:
						getFieldTranslation({
							field: org,
							translationKey: 'name',
							locale
						}) || org.name
				}));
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

export const getAdminDashboardFilterFormSchema = ({
	t,
	lookupType
}: {
	t: ITranslateFunction;
	lookupType: UserType;
}): InputSchema[] => {
	return [
		...getDashboardFilterFormBaseSchema({
			t,
			lookupType
		})
	];
};
