export const COURSES_APIS = {
	CREATE: '/courses',
	COURSE_CODE_SUGGESTIONS: '/courses/course-code-suggestions',
	GET_BY_ID: (id: string): string => `/courses/${id}`,
	UPDATE: (id: string): string => `/courses/${id}`,
	DELETE: (id: string, restore = false): string => `/courses/${id}?_restore=${restore}`
};
