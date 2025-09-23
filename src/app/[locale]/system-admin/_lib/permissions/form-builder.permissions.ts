import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const FORM_BUILDER_PERMISSIONS = {
	canViewRegistrationFormCategories: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !!websiteSettings?.registration_form_categories_enabled
	})
};
