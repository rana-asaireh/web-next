export const FORM_BUILDER_APIS = [];

export const SCREEN_VISIBILITY_APIS = {
	GET_ALL_SCREENS: '/screens',
	UPDATE_SCREENS: '/screens'
};

export const CURRENCY_EXCHANGE_APIS = {
	GET_ALL: '/currency-exchange',
	CREATE: '/currency-exchange',
	UPDATE: (id: string): string => `/currency-exchange/${id}`,
	GET_ONE: (id: string): string => `/currency-exchange/${id}`,
	DELETE: (id: string): string => `/currency-exchange/${id}`
};
