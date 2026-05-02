import {IconEye} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {
	IDashboardAnalyticsModalSchema,
	IDashboardAnalyticsModalParams,
	IDashboardAnalyticsModalState,
	IDashboardModalMapped,
	IDashboardModalResponse,
	IModalColumnDef
} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {IRawApiData} from '@dashboard/_lib/models/common.types';
import {toRecord, toArray, getTranslation, formatDashboardValue} from './dashboard-schemas-shared-methods';
import {resolveDashboardTitle} from '@dashboard/_lib/utils/dashboard';

const baseColumns: IModalColumnDef[] = [
	{key: 'job_number', headerKey: 'job_id'},
	{key: 'job_title', headerKey: 'job_title'},
	{key: 'country', headerKey: 'country'},
	{key: 'city', headerKey: 'city'},
	{key: 'org_structure', headerKey: 'org_structure'},
	{key: 'number_of_vacancies', headerKey: 'number_of_vacancies'},
	{key: 'creation_date', headerKey: 'job_creation_date', isDate: true},
	{key: 'expiration_date', headerKey: 'job_expiration_date', isDate: true},
	{
		key: 'job_details',
		headerKey: 'job_details',
		fitContent: true,
		render: (row) =>
			row._id ? (
				<Center>
					<KbCardActionButton
						icon={IconEye}
						color="primary"
						onClick={() => window.open(`/jobs/details/${row._id}`, '_blank')}
					/>
				</Center>
			) : null
	}
];

const mapJobDetailHit = ({
	hit,
	locale,
	params,
	t
}: {
	hit: IRawApiData;
	locale: string;
	params: IDashboardAnalyticsModalParams;
	t: (key: string) => string;
}): IRawApiData => {
	const src = toRecord(hit._source) ?? hit;
	const id = (hit._id ?? toRecord(src)._id) as string | undefined;
	const {jobStatus, jobSection} = params;
	const isVacancyStats = jobSection === DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS;

	const basicDetails = toRecord(src.basic_details);
	const extraDetails = toRecord(src.extra_details);

	const numberOfVacancies = (basicDetails.number_of_vacancies as number) ?? (src.number_of_vacancies as number) ?? 0;
	const closedVacancies = (src.closed_vacancies as number) ?? 0;
	const unfilledVacancies = Math.max(0, numberOfVacancies - closedVacancies);

	const orgStructure = toRecord(basicDetails.org_structure);
	const orgStructureName =
		(getTranslation(orgStructure.translations, locale).name as string) ?? (orgStructure.name as string) ?? '';

	const cityArray = Array.isArray(src.extra_details) ? [] : toArray(extraDetails.job_city ?? src.city);
	const cities = cityArray
		.map(
			(cityItem) =>
				(getTranslation(toRecord(cityItem).translations, locale).job_post as string) ??
				(toRecord(cityItem).name as string) ??
				(cityItem as unknown as string)
		)
		.join(t('comma') || ', ');

	const jobCountry = toRecord(extraDetails.job_country);
	const srcTranslations = getTranslation(src.translations, locale);

	return {
		job_number: (src.job_post_number as string) ?? (src.job_number as string) ?? '',
		job_title:
			(srcTranslations.title as string) ?? (basicDetails.title as string) ?? (src.job_title as string) ?? '',
		country:
			(getTranslation(jobCountry.translations, locale).job_post as string) ??
			(jobCountry.name as string) ??
			(src.country as string) ??
			'',
		city: cities,
		org_structure: orgStructureName,
		number_of_vacancies: formatDashboardValue(numberOfVacancies),
		...(isVacancyStats &&
		(jobStatus === DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE || jobStatus === DASHBOARD_JOB_STATUS.EXPIRED)
			? {
					filled_Vacancies: formatDashboardValue(closedVacancies),
					unfilled_Vacancies: formatDashboardValue(unfilledVacancies)
				}
			: {}),
		...(!isVacancyStats
			? {
					number_of_open_vacancies: formatDashboardValue(unfilledVacancies),
					salary_range:
						extraDetails.expected_monthly_salary_from != null
							? `${extraDetails.expected_monthly_salary_from} - ${extraDetails.expected_monthly_salary_to}`
							: '-'
				}
			: {}),
		creation_date: (src.created_at ?? src.creation_date) as string,
		expiration_date: (extraDetails.expiry_date ?? src.expiration_date) as string,
		...(isVacancyStats && jobStatus === DASHBOARD_JOB_STATUS.PUBLISHED
			? {
					status: (() => {
						const latestStatus = toRecord(toRecord(src.latest_status).status);

						return (
							(getTranslation(latestStatus.translations, locale)?.name as string) ??
							(latestStatus.name as string) ??
							''
						);
					})()
				}
			: {}),
		_id: id
	};
};

export const jobDetailsSchema: IDashboardAnalyticsModalSchema = {
	id: 'job-details',
	getTitle: (translationFn, params) => {
		const statusKey = params.jobStatus?.replace(/-/g, '_') ?? 'job_details';

		return resolveDashboardTitle({t: translationFn, rawTitle: params.title || statusKey});
	},
	search: {
		show: true,
		type: 'dropdown',
		placeholderKey: 'search_by_job_title_v2',
		searchKey: 'name'
	},
	columns: (params: IDashboardAnalyticsModalParams): IModalColumnDef[] => {
		const {jobStatus, jobSection} = params;
		const isVacancyStats = jobSection === DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS;
		const cols: IModalColumnDef[] = [...baseColumns];

		if (
			isVacancyStats &&
			(jobStatus === DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE || jobStatus === DASHBOARD_JOB_STATUS.EXPIRED)
		) {
			cols.splice(
				6,
				0,
				{key: 'filled_Vacancies', headerKey: 'filled_vacancies_v1'},
				{key: 'unfilled_Vacancies', headerKey: 'unfilled_vacancies'}
			);
		}

		if (!isVacancyStats) {
			cols.splice(6, 0, {key: 'salary_range', headerKey: 'salary_range'});
			if (jobStatus === DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE) {
				cols.splice(6, 0, {key: 'number_of_open_vacancies', headerKey: 'number_of_open_vacancies'});
			}
		}

		if (isVacancyStats && jobStatus === DASHBOARD_JOB_STATUS.PUBLISHED) {
			cols.splice(cols.length - 1, 0, {key: 'status', headerKey: 'status'});
		}

		return cols;
	},
	getEndpoint: (params) => `${API_LINKS.MODAL_JOB_POST_DETAILS}/${params.jobStatus ?? ''}`,
	buildQueryParams: (
		params: IDashboardAnalyticsModalParams,
		state: IDashboardAnalyticsModalState
	): Record<string, string | number | boolean> => {
		const qp: Record<string, string | number | boolean> = {page: state.page};
		if (params.jobSection) qp.section = params.jobSection;
		if (state.search) qp.name = state.search;

		return qp;
	},
	mapResponse: (
		raw: IDashboardModalResponse,
		params: IDashboardAnalyticsModalParams,
		locale: string,
		t: (key: string) => string
	): IDashboardModalMapped => {
		if (raw?.hits?.hits) {
			return {
				rows: raw.hits.hits.map((hit) => mapJobDetailHit({hit: hit as IRawApiData, locale, params, t})),
				totalDocs: typeof raw.hits.total === 'object' ? (raw.hits.total?.value ?? 0) : (raw.hits.total ?? 0),
				limit: 10
			};
		}
		if (raw?.docs) {
			return {
				rows: raw.docs.map((doc) => mapJobDetailHit({hit: doc as IRawApiData, locale, params, t})),
				totalDocs: raw.totalDocs ?? 0,
				limit: raw.limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},
	export: {
		getEndpoint: (params) => `${API_LINKS.EXPORT_JOB_POST_DETAILS}/${params.jobStatus ?? ''}`
	}
};
