export const SCREEN_VISIBILITY_APIS = {
	GET_ALL_SCREENS: '/screens',
	UPDATE_SCREENS: '/screens'
};

export const SYSTEM_LANGUAGES_APIS = {
	RESOURCE: '/dictionary-languages',
	LIST: '/dictionary-languages/filter',
	CREATE: '/dictionary-languages',
	UPDATE: (id: string): string => `/dictionary-languages/${id}`,
	DELETE: ({id, restore = false}: {id: string; restore?: boolean}): string =>
		`/dictionary-languages/${id}?_restore=${restore}`
};

export const FORM_BUILDER_APIS = [];
export const SUBSCRIPTION_EXPIRY_APIS = {
	GET_SUBSCRIPTION_EXPIRY: '/system-admin/subscription-expiry',
	UPDATE_SUBSCRIPTION_EXPIRY: '/technical-settings/subscription-expiry'
};
