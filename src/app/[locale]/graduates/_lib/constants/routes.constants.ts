export const CAREER_FAIR_EVENTS_ROUTES = {
	CAREER_FAIR_EVENTS_LIST: '/admin/career-fair-events'
};

export const COURSES_ROUTES = {
	COURSE_LIST: '/jobs/courses',
	CREATE: '/jobs/courses/create',
	UPDATE: (id: string): string => `/jobs/courses/update/${id}`
};
