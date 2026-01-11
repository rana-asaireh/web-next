export const FOLDERS_APIS = {
	GET_ALL: '/folders',
	CREATE: '/folders',
	UPDATE: (id: string): string => `/folders/${id}`,
	DELETE: (id: string, restore = false): string => `/folders/${id}?_restore=${restore}`,
	GET_BY_ID: (id: string): string => `/folders/${id}`
};
