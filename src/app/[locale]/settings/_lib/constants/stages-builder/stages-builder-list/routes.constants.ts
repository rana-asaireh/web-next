export const STAGES_BUILDER_ROUTES = {
	STAGES_BUILDER_LIST: '/settings/stages-builder',
	STAGES_BUILDER_CREATE: (templateId?: string): string => {
		if (templateId) {
			return `/admin/stages-builder/templates/update/${templateId}/create`;
		}

		return '/admin/stages-builder/create';
	},
	STAGES_BUILDER_UPDATE: (id: string, templateId?: string): string => {
		if (templateId) {
			return `/admin/stages-builder/templates/update/${id}/update/${templateId}`;
		}

		return `/admin/stages-builder/update/${id}`;
	}
};
