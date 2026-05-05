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
import {jobApplicationsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-job-applications-modal';
import {jobDetailsSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-job-details-modal';
import {referredCandidatesSchema} from '@dashboard/_lib/utils/analytics-modal-schemas/dashboard-referred-candidates-modal';
import {
	DASHBOARD_JOB_STATUS,
	DASHBOARD_JOB_SECTIONS
} from '@dashboard/_lib/constants/dashboard-jobs-analytics.constants';
import {IModalActiveState} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {IStatConfig} from '@dashboard/_lib/models/dashboard-jobs-breakdown.interface';

export const getStatConfigs = ({t}: {t: (key: string) => string}): Record<string, IStatConfig> => ({
	'total-requested': {
		titleKey: t('total_number_of_requested_jobs'),
		icon: IconArrowRight,
		getValue: (statsData) => statsData.total_number_of_requisitions ?? 0
	},
	'total-successful': {
		titleKey: t('total_number_of_successful'),
		icon: IconCircleCheck,
		getValue: (statsData) => statsData.total_number_of_successful ?? 0
	},
	'total-published': {
		titleKey: t('total_number_of_published'),
		icon: IconChecks,
		getValue: (statsData) => statsData.total_published_jobs ?? 0
	},
	'total-on-balance': {
		titleKey: t('total_number_of_balance'),
		icon: IconCircleFilled,
		getValue: (statsData) => statsData.total_number_of_balance ?? 0
	},
	'total-on-hold': {
		titleKey: t('total_number_of_on_hold'),
		icon: IconFile,
		getValue: (statsData) => statsData.total_on_hold_count ?? 0
	},
	'total-cancelled': {
		titleKey: t('total_number_of_canceled'),
		icon: IconCircleX,
		getValue: (statsData) => statsData.cancelled_job ?? 0
	},
	'total-transfer': {
		titleKey: t('total_number_of_transfer'),
		icon: IconSend,
		getValue: (statsData) => statsData.total_number_of_transfer ?? 0
	},
	'total-sourcing': {
		titleKey: t('total_number_of_sourcing'),
		icon: IconListCheck,
		getValue: (statsData) => statsData.total_number_of_sourcing ?? 0
	},
	'total-open-vacancies': {
		titleKey: t('total_number_of_open_vacancies'),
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
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED, title: t('published_jobs')}
			};
		case 'total-successful':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.SUCCESSFUL, title: t('successful_jobs')}
			};
		case 'total-requested':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.REQUESTED, title: t('requested_jobs')}
			};
		case 'total-on-balance':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.BALANCE, title: t('balance_jobs')}
			};
		case 'total-on-hold':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.HOLD, title: t('hold_jobs')}
			};
		case 'total-cancelled':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.CANCELED, title: t('canceled_jobs_v1')}
			};
		case 'total-sourcing':
			return {
				schema: jobDetailsSchema,
				params: {jobStatus: DASHBOARD_JOB_STATUS.SOURCING, title: t('sourcing_jobs')}
			};
		case 'total-open-vacancies':
			return {
				schema: jobDetailsSchema,
				params: {
					jobStatus: DASHBOARD_JOB_STATUS.PUBLISHED_ACTIVE,
					jobSection: DASHBOARD_JOB_SECTIONS.JOB_VACANCY_STATS,
					title: t('open_vacancies')
				}
			};
		case 'total-transfer':
			return {
				schema: jobApplicationsSchema,
				params: {title: t('transfer_jobs'), isInternal: true}
			};
		case 'total-referred':
			return {
				schema: referredCandidatesSchema,
				params: {title: t('referred_candidates')}
			};
		default:
			return null;
	}
};
