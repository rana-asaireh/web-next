export const CANDIDATE_ROUTES = {
	CANDIDATE_SEARCH: '/admin/talent-acquisition/candidate-search',
	CANDIDATE_SEARCH_LIST: '/search/candidate-search-list',
	CANDIDATE_SEARCH_PROFILE: (id: string): string => `/admin/talent-acquisition/candidate-search/profile/${id}`
};
