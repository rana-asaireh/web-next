import {FORM_BUILDER_PERMISSIONS} from '@system-admin/_lib/permissions/form-builder.permissions';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	FORM_BUILDER_ROUTES,
	SYSTEM_USER_CUSTOMIZATION_ROUTES
} from '@system-admin/_lib/constants/routes.constants';
import {SYSTEM_ADMIN_PERMISSIONS} from '../permissions/system-admin.permissions';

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
		...FORM_BUILDER_PERMISSIONS.canViewFieldsBuilderTab()
	},
	{
		label: t('form_builder'),
		route: FORM_BUILDER_ROUTES.FORM_REGISTRATION,
		routesToActivate: [],
		...FORM_BUILDER_PERMISSIONS.canViewFormBuilderTab()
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
		...SYSTEM_ADMIN_PERMISSIONS.canViewFilterCustomizationPage()
	},
	{
		label: t('job_customization'),
		route: SYSTEM_USER_CUSTOMIZATION_ROUTES.ADD_JOB,
		routesToActivate: [],
		...SYSTEM_ADMIN_PERMISSIONS.canViewJobCustomizationPage()
	},
	{
		label: t('cv_customization'),
		route: SYSTEM_USER_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION,
		routesToActivate: [],
		...SYSTEM_ADMIN_PERMISSIONS.canViewCvCustomizationPage()
	}
];
