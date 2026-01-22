export const STAGES_TEMPLATE_APIS = {
	GET_ALL_Templates: '/stage-templates',
	CREATE_Template: '/stage-templates',
	COPY_Template: '/stage-templates/copy-stage-template',
	DELETE_Template: (id: string, restore?: boolean): string =>
		`/stage-templates/${id}${restore ? '?_restore=' + restore : ''}`
};
