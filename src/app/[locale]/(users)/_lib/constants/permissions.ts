import {ElementType} from 'react';
import {
	IconDashboard,
	IconSettings,
	IconUserSearch,
	IconBriefcase
} from '@tabler/icons-react';
import {JOBS_ROUTES} from '@jobs/_lib/constants/constants';
import {ROUTES} from '@auth/_lib/constants/constants';
import {DASHBOARD_ROUTES} from '@dashboard/_lib/constants/constants';
import {CANDIDATE_ROUTES} from '@search/_lib/constants/constants';

export const USER_PERMISSIONS = {
	VIEW_DASHBOARD: 'view-dashboard',
	EXPORT_DASHBOARD_REPORT: 'export-dashboard-report',
	VIEW_JOBS: 'view-jobs',
	ADD_JOBS: 'add-jobs',
	EDIT_JOBS: 'edit-jobs',
	VIEW_RATINGS: 'view-ratings',
	ADD_RATING: 'add-rating',
	VIEW_TEAM_FEEDS: 'view-team-feeds',
	ADD_TEAM_FEEDS: 'add-team-feeds',
	DOWNLOAD_DOCUMENTS: 'download-documents',
	VIEW_DOCUMENTS: 'view-documents',
	VIEW_COMPANY_PROFILE: 'view-company-profile',
	EDIT_COMPANY_PROFILE: 'edit-company-profile',
	SEARCH_CANDIDATES: 'search-candidates',
	INVITE_CANDIDATE_TO_APPLY: 'invite-candidate-to-apply',
	VIEW_JOB_APPLICATIONS: 'view-job-applications',
	VIEW_SUGGESTED_CANDIDATES: 'view-suggested-candidates',
	UPLOAD_CV: 'upload-cv',
	MOVE_CANDIDATE_TO_NEXT_STAGE: 'move-candidate-to-next-stage',
	MOVE_CANDIDATE_TO_SUCCESSFUL_UNSUCCESSFUL_STAGES:
		'move-candidate-to-successful-unsuccessful-stages',
	SCHEDULE_INTERVIEWS: 'schedule-interviews',
	RE_SCHEDULE_INTERVIEWS: 're-schedule-interviews',
	SHARE_OFFER: 'share-offer',
	RE_SHARE_OFFER: 're-share-offer',
	VIEW_EMPLOYEES: 'view-employees',
	EXPORT_EMPLOYEES_REPORT: 'export-employees-report',
	ADD_EMPLOYEES: 'add-employees',
	EDIT_EMPLOYEES: 'edit-employees',
	DELETE_RESTORE_EMPLOYEES: 'delete-restore-employees',
	VIEW_JOB_TEMPLATES: 'view-job-templates',
	ADD_JOB_TEMPLATES: 'add-job-templates',
	EDIT_JOB_TEMPLATES: 'edit-job-templates',
	DELETE_RESTORE_JOB_TEMPLATES: 'delete-restore-job-templates',
	VIEW_OFFER_LETTERS: 'view-offer-letters',
	ADD_OFFER_LETTERS: 'add-offer-letters',
	EDIT_OFFER_LETTERS: 'edit-offer-letters',
	DELETE_RESTORE_OFFER_LETTERS: 'delete-restore-offer-letters',
	VIEW_LOCATIONS: 'view-locations',
	ADD_LOCATIONS: 'add-locations',
	EDIT_LOCATIONS: 'edit-locations',
	DELETE_RESTORE_LOCATIONS: 'delete-restore-locations',
	VIEW_EMPLOYERS: 'view-employers',
	VIEW_DICTIONARY: 'view-dictionary',
	VIEW_ADMIN_JOB_POSTS: 'view-admin-jobs-posts',
	RESEND_PASSWORD: 'resend-password'
};

export const PERMISSIONS_GROUPS_ICONS_MAP: Record<string, ElementType> = {
	dashboard: IconDashboard,
	'company-profile': IconBriefcase,
	'candidate-search': IconUserSearch,
	settings: IconSettings,
	jobs: IconBriefcase,
	applications: IconBriefcase
};

export const EMPLOYEE_PERMISSIONS_ROUTE_MAP: Record<string, string> = {
	[USER_PERMISSIONS.VIEW_DASHBOARD]: DASHBOARD_ROUTES.DASHBOARD(),
	[USER_PERMISSIONS.VIEW_COMPANY_PROFILE]: ROUTES.EMPLOYER_PROFILE,
	[USER_PERMISSIONS.VIEW_JOBS]: JOBS_ROUTES.JOBS_LIST(),
	[USER_PERMISSIONS.SEARCH_CANDIDATES]: CANDIDATE_ROUTES.CANDIDATE_SEARCH
};
