export const FOLDER_ROUTES = {
	// Next.js list route (locale-prefixed by [locale] segment)
	FOLDER_LIST: '/folders',
	// Old Angular details route, used when navigating from Next folders list to the legacy candidate view
	FOLDER_DETAILS_ANGULAR: (id: string, status = 'active_complete'): string =>
		`/admin/talent-acquisition/folders/folder/${id}?status=${status}`
};
