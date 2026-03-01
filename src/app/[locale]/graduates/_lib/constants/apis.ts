export const COURSES_APIS = {
	CREATE: '/courses',
	LIST: '/courses',
	ID_SUGGESTION: '/courses/id-suggestion',
	GET_BY_ID: (id: string): string => `/courses/${id}`,
	UPDATE: (id: string): string => `/courses/${id}`,
	DELETE: (id: string, restore = false): string => `/courses/${id}?_restore=${restore}`
};
export const COURSE_APIS = {
	LIST: ({queryString}: {queryString?: string} = {}): string => `/courses${queryString ? `?${queryString}` : ''}`,
	DELETE: ({courseId, isRestore}: {courseId: string; isRestore: boolean}): string =>
		`/courses/${courseId}?_restore=${isRestore}`
};
