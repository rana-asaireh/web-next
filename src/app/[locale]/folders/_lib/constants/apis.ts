export const FOLDERS_APIS = {
	GET_ALL: (queryString: string): string => `/folders?${queryString}`,
	CREATE: '/folders',
	UPDATE: (id: string): string => `/folders/${id}`,
	DELETE: (id: string, restore = false): string => `/folders/${id}?_restore=${restore}`,
	GET_BY_ID: (id: string): string => `/folders/${id}`
};
