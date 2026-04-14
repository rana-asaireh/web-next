export const COURSES_APIS = {
	CREATE: '/courses',
	LIST: ({queryString}: {queryString?: string} = {}): string => `/courses${queryString ? `?${queryString}` : ''}`,
	CODE_SUGGESTION: '/courses/code-suggestion',
	GET_BY_ID: (id: string): string => `/courses/${id}`,
	UPDATE: (id: string): string => `/courses/${id}`,
	DELETE: (id: string, restore = false): string => `/courses/${id}?_restore=${restore}`,
	APPLY_COURSE: '/course-applications'
};
export const GRADUATE_SEARCH_API_LINKS = {
	GRADUATE_SEARCH_LIST: '/job-applications',
	LINK_CANDIDATE_WITH_COMPANY: (id: string): string => `/course-applications/${id}/link`,
	UNLINK_CANDIDATE_WITH_COMPANY: (id: string): string => `/course-applications/${id}/unlink`,
	BULK_LINK_CANDIDATE_WITH_COMPANY: '/course-applications/bulk/link'
};
