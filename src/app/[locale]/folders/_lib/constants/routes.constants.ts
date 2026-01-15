export const FOLDER_ROUTES = {
	FOLDER_LIST: '/folders',
	//TODO: to be updated after refactoring folder details route
	FOLDER_DETAILS: (id: string, status = 'active_complete'): string =>
		`/admin/talent-acquisition/folders/folder/${id}?status=${status}`
};
