export const JOBSEEKER_ROUTES = {
	JOBSEEKER_PROFILE: '', //TODO: to be deleted but for now it used in many unneeded files
	PROFILE: '/job-seeker/profile',
	ALL_JOBS: '/job-seeker/jobs/all-jobs',
	ALL_COURSES: '/jobseeker/courses/all-courses',
	COURSE_DETAILS: '/jobseeker/courses/[id]',
	MY_COURSES: '/job-seeker/courses/my-courses'
};

export const USERS_DYNAMIC_ROUTES = [JOBSEEKER_ROUTES.COURSE_DETAILS];
