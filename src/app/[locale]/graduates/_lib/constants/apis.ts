export const COURSES_APIS = {
	CREATE: '/courses',
	LIST: ({queryString}: {queryString?: string} = {}): string => `/courses${queryString ? `?${queryString}` : ''}`,
	CODE_SUGGESTION: '/courses/code-suggestion',
	GET_BY_ID: (id: string): string => `/courses/${id}`,
	UPDATE: (id: string): string => `/courses/${id}`,
	DELETE: (id: string, restore = false): string => `/courses/${id}?_restore=${restore}`
};
export const GRADUATE_SEARCH_API_LINKS = {
	//TODO:Update when integration with BE
	GRADUATE_SEARCH_LIST: '/candidate-search',
	LINK_CANDIDATE_WITH_COMPANY: '',
	UNLINK_CANDIDATE_WITH_COMPANY: ''
};
