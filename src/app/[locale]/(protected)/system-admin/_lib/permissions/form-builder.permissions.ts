import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isSystemAdmin} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const FORM_BUILDER_PERMISSIONS = {
	canViewRegistrationFormCategories: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => ({
		isVisible: !!websiteSettings?.registration_form_categories_enabled && isSystemAdmin({userType: user.type})
	}),
	canViewFieldsBuilderTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewFormBuilderTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	})
};
