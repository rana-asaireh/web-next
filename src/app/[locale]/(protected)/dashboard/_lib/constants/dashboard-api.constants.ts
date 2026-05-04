const JOBS_TITLES_BASE = '/dashboard/jobs-titles';

export const DASHBOARD_API = {
	JOBS_TITLES_BASE,
	JOBS_TITLES_WITH_RECRUITERS: `${JOBS_TITLES_BASE}?has_closed_vacancies=true&has_recruiters=true`,
	JOBS_TITLES_DEFAULT: `${JOBS_TITLES_BASE}?limit=200`,
	RECRUITERS: '/admins?role_key=recruiter&status=all'
};
