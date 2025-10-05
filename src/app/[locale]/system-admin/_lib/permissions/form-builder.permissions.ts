import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const FORM_BUILDER_PERMISSIONS = {
	canViewRegistrationFormCategories: ({
		websiteSettings
	}: {
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !!websiteSettings?.registration_form_categories_enabled
	}),
	canViewFieldsBuilderTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewFormBuilderTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	})
};
