export const FORM_BUILDER_APIS = [];

export const SCREEN_VISIBILITY_APIS = {
	GET_ALL_SCREENS: '/screens',
	UPDATE_SCREENS: '/screens'
};

export const CURRENCY_EXCHANGE_APIS = {
	GET_ALL_CURRENCY_EXCHANGE: '/currency-exchange',
	CREATE_CURRENCY_EXCHANGE: '/currency-exchange',
	UPDATE_CURRENCY_EXCHANGE: (id: string): string => `/currency-exchange/${id}`,
	GET_CURRENCY_EXCHANGE: (id: string): string => `/currency-exchange/${id}`
};

export const SUBSCRIPTION_EXPIRY_APIS = {
	GET_SUBSCRIPTION_EXPIRY: '/system-admin/subscription-expiry',
	UPDATE_SUBSCRIPTION_EXPIRY: '/technical-settings/subscription-expiry'
};
