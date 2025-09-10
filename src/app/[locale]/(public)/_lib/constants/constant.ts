export const PUBLIC_ROUTES: Record<string, string> = {
	ALL_PARTNERS: '/all-partners',
	ALL_JOBS: '/all-jobs',
	PUBLIC: '/public',
	JOBSEEKER: '/public/jobseeker',
	NOT_FOUND: '/404',
	LANDING_PAGE: '/'
};
export const JOBS_DETAILS_APP_LINK = `${process.env.NEXT_PUBLIC_API_SERVER}/jobDetails?ID=`;
