export const FORM_BUILDER_APIS = [];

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

export const CURRENCY_EXCHANGE_APIS = {
	GET_ALL_CURRENCY_EXCHANGE: '/currency-exchange',
	CREATE_CURRENCY_EXCHANGE: '/currency-exchange',
	UPDATE_CURRENCY_EXCHANGE: (id: string): string => `/currency-exchange/${id}`
};

export const TECHNICAL_SUPPORT_APIS = {
	USERS_EMAILS: '/users/emails?include_deleted=false',
	CHANGE_EMAIL: '/technical-support/change-email',
	GET_MODELS: '/technical-support/models',
	GET_MODEL_IDS: (id: string): string => `/technical-support/models/${id}`,
	DELETE_IDS_FROM_MODEL: (id: string): string => `/technical-support/models/${id}`
};

export const SUBSCRIPTION_EXPIRY_APIS = {
	GET_SUBSCRIPTION_EXPIRY: '/system-admin/subscription-expiry',
	UPDATE_SUBSCRIPTION_EXPIRY: '/technical-settings/subscription-expiry'
};

export const SMS_SETTINGS_APIS = {
	GET_SMS_PROVIDERS: '/service-providers/sms_services',
	GET_ACTIVE_SMS_SERVICE: '/service-providers/sms_services/active',
	UPDATE_SMS_SETTINGS: '/technical-settings/sms'
};

export const EMAIL_LOG_APIS = {
	GET_EMAIL_LOGS: '/email-logs',
	EXPORT_EMAIL_LOGS_EXCEL: '/email-logs/export'
};

export const CUSTOMIZATION_APIS = {
	FIELD_CUSTOMIZATION: '/field-customization'
};
