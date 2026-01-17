export const STAGES_BUILDER_ROUTES = {
	STAGES_BUILDER_LIST: '/settings/stages-builder',
	STAGES_BUILDER_UPDATE: (templateId: string): string => `/admin/stages-builder/templates/update/${templateId}`
};
