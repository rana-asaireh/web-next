export const COURSES_APIS = {
	CREATE: '/courses',
	LIST: ({queryString}: {queryString?: string} = {}): string => `/courses${queryString ? `?${queryString}` : ''}`,
	ID_SUGGESTION: '/courses/id-suggestion',
	GET_BY_ID: (id: string): string => `/courses/${id}`,
	UPDATE: (id: string): string => `/courses/${id}`,
	DELETE: (id: string, restore = false): string => `/courses/${id}?_restore=${restore}`
};
