import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {
	isEmployerSystem,
	isSiteManager,
	isSiteMangerSystem
} from '@users/_lib/utils/user-type';

export const ADMIN_SETTINGS_PERMISSIONS = {
	IS_VIEW_ACCESS_REQUEST_SETTINGS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions: userPermissions} = user || {};
		const {sso_enabled} = websiteSettings || {};

		return (
			!!sso_enabled &&
			hasPermissions({
				requiredPermissions: [
					USER_PERMISSIONS.ADMIN_ACCESS_REQUEST_LIST
				],
				userPermissions
			})
		);
	},
	IS_VIEW_HIRING_PROGRAMS_SETTINGS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions: userPermissions} = user || {};
		const {hiring_program_enabled} = websiteSettings || {};

		return (
			!!hiring_program_enabled &&
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.HIRING_PROGRAM_LIST],
				userPermissions
			})
		);
	},
	IS_VIEW_DROPDOWN_VALUES_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.DROPDOWN_VALUES_LIST],
				userPermissions: permissions
			}) &&
			(!websiteSettings?.multi_employer_enabled ||
				!isEmployerSystem({user}))
		);
	},
	IS_VIEW_INTERNAL_DATABASE_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};
		const {internal_database} = websiteSettings || {};

		return (
			!!internal_database &&
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.DROPDOWN_LIST],
				userPermissions: permissions || []
			})
		);
	},
	IS_VIEW_MULTI_EMPLOYER_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		return isSiteManager({user}) && isSiteMangerSystem({user});
	},
	IS_VIEW_ROUTING_DOCS_SETTINGS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {show_routing_docs} = websiteSettings || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_LIST],
				userPermissions: user?.permissions
			}) && !!show_routing_docs
		);
	},
	IS_VIEW_JOB_VACANCY_SETTINGS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};
		const {job_vacancy_approver_cycle_enabled} = websiteSettings || {};

		return (
			hasPermissions({
				requiredPermissions: [
					USER_PERMISSIONS.JOB_VACANCY_REQUISITIONS_UPDATE
				],
				userPermissions: permissions || []
			}) && !!job_vacancy_approver_cycle_enabled
		);
	},
	IS_VIEW_ALERT_TEMPLATES_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.EMAIL_TEMPLATES_LIST],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	},
	IS_VIEW_JOB_TEMPLATES_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.JOB_TEMPLATES_LIST],
				userPermissions
			}) && !isSiteMangerSystem({user})
		);
	},
	IS_VIEW_BRANDING_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [
					USER_PERMISSIONS.THEME_SETTINGS_LIST,
					USER_PERMISSIONS.EVALUATION_FORM_LAYOUTS_LIST
				],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	},
	IS_VIEW_INVIEWS_SETTINGS_PAGE: ({
		user,
		websiteSettings
	}: {
		user: IUserLoginData;
		websiteSettings?: IWebsiteSettings;
	}): boolean => {
		const {permissions} = user || {};
		const {inviews_settings} = websiteSettings || {};

		return (
			!isEmployerSystem({user}) &&
			!!inviews_settings?.enabled &&
			hasPermissions({
				requiredPermissions: [
					USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_LIST
				],
				userPermissions: permissions || []
			})
		);
	},
	IS_VIEW_REMINDERS_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.SLA_REMINDER_LIST],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	},
	IS_VIEW_DICTIONARY_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.DICTIONARY_LIST],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	},
	IS_VIEW_AUDIT_LOG_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.AUDIT_LOG_LIST],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	},
	IS_VIEW_AUDIT_SECURITY_SETTINGS_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions: userPermissions} = user || {};

		return (
			hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.AUDIT_LOG_SECURITY_LIST],
				userPermissions
			}) && !isEmployerSystem({user})
		);
	}
};
