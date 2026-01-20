export const STAGES_TEMPLATE_APIS = {
	GET_ALL_Templates: '/stage-templates',
	GET_Template_BY_ID: (id: string): string => `/stage-templates/${id}`,
	CREATE_Template: '/stage-templates',
	UPDATE_Template: (id: string): string => `/stage-templates/${id}`,
	DELETE_Template: (id: string, restore?: boolean): string =>
		`/stage-templates/${id}${restore ? '?_restore=' + restore : ''}`
};
