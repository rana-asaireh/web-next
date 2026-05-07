import {FORM_BUILDER_PERMISSIONS} from '@system-admin/_lib/permissions/form-builder.permissions';
import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	FORM_BUILDER_ROUTES,
	SYSTEM_ADMIN_CUSTOMIZATION_ROUTES,
	SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES
} from '@system-admin/_lib/constants/routes.constants';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const getSystemFormBuilderSideMenuLinks = ({
	t,
	websiteSettings,
	user
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
	user: IUserFullData;
}): INavItem[] => [
	{
		label: t('fields_builder'),
		route: FORM_BUILDER_ROUTES.FIELDS_BUILDER,
		routesToActivate: [],
		...FORM_BUILDER_PERMISSIONS.canViewFieldsBuilderTab({user})
	},
	{
		label: t('form_builder'),
		route: FORM_BUILDER_ROUTES.FORM_REGISTRATION,
		routesToActivate: [],
		...FORM_BUILDER_PERMISSIONS.canViewFormBuilderTab({user})
	},
	{
		label: t('reg_form_categories'),
		route: FORM_BUILDER_ROUTES.CATEGORIES,
		routesToActivate: [],
		...FORM_BUILDER_PERMISSIONS.canViewRegistrationFormCategories({
			user,
			websiteSettings
		})
	}
];

export const getSystemCustomizationSideMenuLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserFullData;
}): INavItem[] => [
	{
		label: t('filter_customization'),
		route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ALL_JOBS,
		routesToActivate: [],
		...SYSTEM_ADMIN_PERMISSIONS.canViewFilterCustomizationPage({user})
	},
	{
		label: t('job_customization'),
		route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.ADD_JOB,
		routesToActivate: [],
		...SYSTEM_ADMIN_PERMISSIONS.canViewJobCustomizationPage({user})
	},
	{
		label: t('cv_customization'),
		route: SYSTEM_ADMIN_CUSTOMIZATION_ROUTES.CV_CUSTOMIZATION,
		routesToActivate: [],
		...SYSTEM_ADMIN_PERMISSIONS.canViewCvCustomizationPage({user})
	}
];

export const getSystemWebsiteSettingsSideMenuLinks = ({
	t,
	user
}: {
	t: ITranslateFunction;
	user: IUserFullData;
}): INavItem[] => [
	{
		label: t('default_values'),
		route: getRouteWithLocale({
			route: SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.DEFAULT_VALUES
		}),
		routesToActivate: [SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.DEFAULT_VALUES],
		...SYSTEM_ADMIN_PERMISSIONS.canViewDefaultValuesPage({user})
	},
	{
		label: t('company_info'),
		route: getRouteWithLocale({
			route: SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.COMPANY_INFO
		}),
		routesToActivate: [SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.COMPANY_INFO],
		...SYSTEM_ADMIN_PERMISSIONS.canViewJobCompanyInfoPage({user})
	},
	{
		label: t('interviews'),
		route: getRouteWithLocale({
			route: SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTERVIEWS
		}),
		routesToActivate: [SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTERVIEWS],
		...SYSTEM_ADMIN_PERMISSIONS.canViewInterviewsPage({user})
	},
	{
		label: t('integration'),
		route: getRouteWithLocale({
			route: SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTEGRATION
		}),
		routesToActivate: [SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.INTEGRATION],
		...SYSTEM_ADMIN_PERMISSIONS.canViewIntegrationPage({user})
	},
	{
		label: t('job_settings'),
		route: getRouteWithLocale({
			route: SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.JOB_SETTINGS
		}),
		routesToActivate: [SYSTEM_ADMIN_WEBSITE_SETTINGS_ROUTES.JOB_SETTINGS],
		...SYSTEM_ADMIN_PERMISSIONS.canViewJobSettingsPage({user})
	}
];
