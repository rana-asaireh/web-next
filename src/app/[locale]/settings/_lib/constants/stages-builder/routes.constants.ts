import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

const STAGES_BUILDER_Template_List = '/settings/stages-builder';
const STAGES_BUILDER_List = '/admin/stages-builder';

export const STAGES_BUILDER_ROUTES = {
	STAGES_BUILDER: (websiteSettings?: IWebsiteSettings): string => {
		switch (websiteSettings?.stage_templates_enabled) {
			case true:
				return STAGES_BUILDER_Template_List;
			default:
				return STAGES_BUILDER_List;
		}
	},
	STAGES_BUILDER_Template_List: STAGES_BUILDER_Template_List,
	STAGES_BUILDER_List: STAGES_BUILDER_List,
	STAGES_BUILDER_UPDATE: (templateId: string): string => `/admin/stages-builder/templates/update/${templateId}`,
	Stages_Builder_List_Create: '/admin/stages-builder/create'
};
