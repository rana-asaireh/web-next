export const STAGES_BUILDER_APIS = {
	GET_ALL_STAGES: '/application-stages',
	UPDATE_ORDER: (id: string, order: number): string => `/application-stages/${id}/reorder/${order}`,
	DELETE: (id: string, restore?: boolean): string =>
		`/application-stages/${id}${restore ? '?_restore=' + restore : ''}`
};

export const STAGES_TEMPLATE_APIS = {
	GET_ALL_Templates: '/stage-templates',
	GET_BY_ID: (id: string): string => `/stage-templates/${id}`,
	CREATE: '/stage-templates',
	UPDATE: (id: string): string => `/stage-templates/${id}`,
	DELETE: (id: string, restore?: boolean): string => `/stage-templates/${id}${restore ? '?_restore=' + restore : ''}`
};
