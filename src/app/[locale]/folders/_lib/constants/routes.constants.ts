export const FOLDER_ROUTES = {
	FOLDER_LIST: '/folders',
	//TODO: to be removed after refactor folder details route
	FOLDER_DETAILS_ANGULAR: (id: string, status = 'active_complete'): string =>
		`/admin/talent-acquisition/folders/folder/${id}?status=${status}`
};
