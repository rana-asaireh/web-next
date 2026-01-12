export const FOLDERS_APIS = {
	GET_ALL_FOLDERS: '/folders',
	CREATE_FOLDERS: '/folders',
	UPDATE_FOLDERS: (id: string): string => `/folders/${id}`,
	DELETE_FOLDERS: (id: string, restore = false): string => `/folders/${id}?_restore=${restore}`,
	GET_FOLDERS_BY_ID: (id: string): string => `/folders/${id}`
};
