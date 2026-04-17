import {
	IconBriefcase,
	IconArrowRight,
	IconCircleCheck,
	IconChecks,
	IconCircleFilled,
	IconFile,
	IconCircleX,
	IconSend,
	IconListCheck
} from '@tabler/icons-react';
import {jobApplicationsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/job-applications-schema';
import {jobDetailsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/job-details-schema';
import {referredCandidatesSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/referred-candidates-schema';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-analytics-modal.constants';
import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {StatConfig} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const getStatConfigs = ({t}: {t: (key: string) => string}): Record<string, StatConfig> => ({
	'total-requested': {
		titleKey: t('total_requested_jobs'),
		icon: IconArrowRight,
		getValue: (statsData) => statsData.total_number_of_requisitions ?? 0
	},
	'total-successful': {
		titleKey: t('total_successful'),
		icon: IconCircleCheck,
		getValue: (statsData) => statsData.total_number_of_successful ?? 0
	},
	'total-published': {
		titleKey: t('total_published'),
		icon: IconChecks,
		getValue: (statsData) => statsData.total_published_jobs ?? 0
	},
	'total-on-balance': {
		titleKey: t('total_on_balance'),
		icon: IconCircleFilled,
		getValue: (statsData) => statsData.total_number_of_balance ?? 0
	},
	'total-on-hold': {
		titleKey: t('total_on_hold'),
		icon: IconFile,
		getValue: (statsData) => statsData.total_on_hold_count ?? 0
	},
	'total-cancelled': {
		titleKey: t('total_cancelled'),
		icon: IconCircleX,
		getValue: (statsData) => statsData.cancelled_job ?? 0
	},
	'total-transfer': {
		titleKey: t('total_transfer'),
		icon: IconSend,
		getValue: (statsData) => statsData.total_number_of_transfer ?? 0
	},
	'total-sourcing': {
		titleKey: t('total_sourcing'),
		icon: IconListCheck,
		getValue: (statsData) => statsData.total_number_of_sourcing ?? 0
	},
	'total-open-vacancies': {
		titleKey: t('total_open_vacancies'),
		icon: IconBriefcase,
		getValue: (statsData) => statsData.job_analysis?.active_vacancies_breakdown?.open_vacancies ?? 0
	},
	'total-referred': {
		titleKey: t('total_no_of_referred_candidates'),
		icon: IconListCheck,
		getValue: (statsData) => statsData.total_number_of_referred_candidates ?? 0
	}
});

export const getStatModalState = ({
	statId,
	t
}: {
	statId: string;
	t: (key: string) => string;
}): IModalActiveState | null => {
	switch (statId) {
		case 'total-published':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED}};
		case 'total-successful':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.SUCCESSFUL}};
		case 'total-requested':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.REQUESTED}};
		case 'total-on-balance':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.BALANCE}};
		case 'total-on-hold':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.HOLD}};
		case 'total-cancelled':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.CANCELED}};
		case 'total-sourcing':
			return {schema: jobDetailsSchema, params: {jobStatus: DASHBOARD_JOB_STATUS.SOURCING}};
		case 'total-open-vacancies':
			return {
				schema: jobDetailsSchema,
				params: {
					jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE,
					jobSection: DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS
				}
			};
		case 'total-transfer':
			return {
				schema: jobApplicationsSchema,
				params: {title: t('total_transfer'), isInternal: true}
			};
		case 'total-referred':
			return {schema: referredCandidatesSchema, params: {}};
		default:
			return null;
	}
};
