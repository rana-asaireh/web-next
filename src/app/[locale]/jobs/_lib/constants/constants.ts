import {UserType} from '@users/_lib/models/user.type';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const JOBS_ROUTES = {
	JOBS_LIST: (userType?: UserType | undefined): string => {
		switch (userType) {
			case USER_TYPE.ADMIN:
				return '/jobs/admin-list';
			default:
				return '/jobs/list';
		}
	},
	SUGGESTED_CANDIDATE: (jobId: string): string =>
		`/jobs/${jobId}/suggested-candidates`,
	APPLICATIONS: (jobId: string): string => `/jobs/${jobId}/applications`,
	ADD_JOB: '/jobs/add-job',
	APPLICATION_HIRING_PROCESS: (jobApplicationId: string): string =>
		`/jobs/hiring-process/${jobApplicationId}`,
	EDIT_JOB: '/jobs/edit-job/[jobId]',
	ADMIN_JOBS: '/jobs/admin-list'
};

export const JOB_STATUS = {
	PUBLISHED: 'Published',
	DRAFT: 'Draft',
	CANCELLED: 'Cancelled',
	EXPIRED: 'Expired'
};

export const STAGES_ORDER = {
	UNSUCCESSFUL: 1000,
	SUCCESSFUL: 999
};

export const PRE_OFFER_STATUS = {
	WAITING: 'WAITING',
	ACCEPTED: 'ACCEPTED',
	REJECTED: 'REJECTED',
	PENDING: 'PENDING'
};
export const PUBLIC_JOBS_ROUTES = {
	ALL_PUBLIC_JOBS: '/all-jobs'
};

export const CAROUSEL_AUTOPLAY_DELAY = 5000;

export const ALL_APPLICATIONS_STAGE_NAME = 'all_applications';

export const DEFAULT_BENEFIT_ICON = 'IconGift';
