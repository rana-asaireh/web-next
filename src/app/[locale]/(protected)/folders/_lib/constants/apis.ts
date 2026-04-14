export const FOLDERS_APIS = {
	GET_ALL_FOLDERS: '/folders',
	CREATE_FOLDER: '/folders',
	UPDATE_FOLDER: (id: string): string => `/folders/${id}`,
	DELETE_FOLDER: (id: string, restore = false): string => `/folders/${id}?_restore=${restore}`
};
