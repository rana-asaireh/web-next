import {FORM_BUILDER_PERMISSIONS} from '@system-admin/_lib/permissions/form-builder.permissions';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	FORM_BUILDER_ROUTES,
	SYSTEM_USER_CUSTOMIZATION_ROUTES
} from '@system-admin/_lib/constants/routes.constants';

export const getSystemFormBuilderSideMenuLinks = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): INavItem[] => [
	{
		label: t('fields_builder'),
		route: FORM_BUILDER_ROUTES.FIELDS_BUILDER,
		routesToActivate: [],
		allowedUserTypes: [USER_TYPE.SYSTEM]
	},
	{
		label: t('form_builder'),
		route: FORM_BUILDER_ROUTES.FORM_REGISTRATION,
		routesToActivate: [],
		allowedUserTypes: [USER_TYPE.SYSTEM]
	},
	{
		label: t('reg_form_categories'),
		route: FORM_BUILDER_ROUTES.CATEGORIES,
		routesToActivate: [],
		...FORM_BUILDER_PERMISSIONS.canViewRegistrationFormCategories({
			websiteSettings
		})
	}
];
export const getSystemCustomizationSideMenuLinks = ({
	t
}: {
	t: ITranslateFunction;
}): INavItem[] => [
	{
		label: t('filter_customization'),
		route: SYSTEM_USER_CUSTOMIZATION_ROUTES.ALL_JOBS,
		routesToActivate: [],
		allowedUserTypes: [USER_TYPE.SYSTEM]
	},
	{
		label: t('job_customization'),
		route: SYSTEM_USER_CUSTOMIZATION_ROUTES.ADD_JOB,
		routesToActivate: [],
		allowedUserTypes: [USER_TYPE.SYSTEM]
	},
	{
		label: t('cv_customization'),
		route: SYSTEM_USER_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION,
		routesToActivate: [],
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}
];
