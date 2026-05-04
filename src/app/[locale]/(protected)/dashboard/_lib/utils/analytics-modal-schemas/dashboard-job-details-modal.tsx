import {IconEye} from '@tabler/icons-react';
import {Center} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {API_LINKS} from '@dashboard/_lib/constants/api';
import {JOB_PUBLIC_ROUTES} from '@dashboard/_lib/constants/routes.constants';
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
import {RawApiData} from '@dashboard/_lib/models/dashboard.type';
import {ensureSafeObject, toArray, getTranslation, formatDashboardValue} from './dashboard-modals-shared-methods';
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
						onClick={() => window.open(JOB_PUBLIC_ROUTES.JOB_DETAILS(row._id as string), '_blank')}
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
	hit: RawApiData;
	locale: string;
	params: IDashboardAnalyticsModalParams;
	t: (key: string) => string;
}): RawApiData => {
	const src = ensureSafeObject(hit._source) ?? hit;
	const id = (hit._id ?? ensureSafeObject(src)._id) as string | undefined;
	const {jobStatus, jobSection} = params;
	const isVacancyStats = jobSection === DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS;

	const basicDetails = ensureSafeObject(src.basic_details);
	const extraDetails = ensureSafeObject(src.extra_details);

	const numberOfVacancies = (basicDetails.number_of_vacancies as number) ?? (src.number_of_vacancies as number) ?? 0;
	const closedVacancies = (src.closed_vacancies as number) ?? 0;
	const unfilledVacancies = Math.max(0, numberOfVacancies - closedVacancies);

	const orgStructure = ensureSafeObject(basicDetails.org_structure);
	const orgStructureName =
		(getTranslation(orgStructure.translations, locale).name as string) ?? (orgStructure.name as string) ?? '';

	const cityArray = Array.isArray(src.extra_details) ? [] : toArray(extraDetails.job_city ?? src.city);
	const cities = cityArray
		.map(
			(cityItem) =>
				(getTranslation(ensureSafeObject(cityItem).translations, locale).job_post as string) ??
				(ensureSafeObject(cityItem).name as string) ??
				(cityItem as unknown as string)
		)
		.join(t('comma') || ', ');

	const jobCountry = ensureSafeObject(extraDetails.job_country);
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
						const latestStatus = ensureSafeObject(ensureSafeObject(src.latest_status).status);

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
		const {hits, docs, totalDocs, limit} = raw ?? {};
		const {hits: innerHits, total} = hits ?? {};
		if (innerHits) {
			return {
				rows: innerHits.map((hit) => mapJobDetailHit({hit: hit as RawApiData, locale, params, t})),
				totalDocs: typeof total === 'object' ? (total?.value ?? 0) : (total ?? 0),
				limit: 10
			};
		}
		if (docs) {
			return {
				rows: docs.map((doc) => mapJobDetailHit({hit: doc as RawApiData, locale, params, t})),
				totalDocs: totalDocs ?? 0,
				limit: limit ?? 10
			};
		}

		return {rows: [], totalDocs: 0, limit: 10};
	},
	export: {
		getEndpoint: (params) => `${API_LINKS.EXPORT_JOB_POST_DETAILS}/${params.jobStatus ?? ''}`
	}
};
