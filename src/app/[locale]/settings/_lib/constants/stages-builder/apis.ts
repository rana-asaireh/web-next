export const STAGES_BUILDER_APIS = {
	GET_ALL_STAGES: '/application-stages',
	UPDATE_Stage_ORDER: (id: string, order: number): string => `/application-stages/${id}/reorder/${order}`,
	DELETE_Stage: (id: string, restore?: boolean): string =>
		`/application-stages/${id}${restore ? '?_restore=' + restore : ''}`
};

export const STAGES_TEMPLATE_APIS = {
	GET_ALL_Templates: '/stage-templates',
	GET_Template_BY_ID: (id: string): string => `/stage-templates/${id}`,
	CREATE_Template: '/stage-templates',
	UPDATE_Template: (id: string): string => `/stage-templates/${id}`,
	DELETE_Template: (id: string, restore?: boolean): string =>
		`/stage-templates/${id}${restore ? '?_restore=' + restore : ''}`
};
