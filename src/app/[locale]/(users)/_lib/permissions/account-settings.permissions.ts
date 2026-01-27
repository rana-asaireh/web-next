import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer} from '@users/_lib/utils/user-type';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAdmin, isJobSeeker} from '@users/_lib/utils/user-type';

export const ACCOUNT_SETTINGS_PERMISSIONS = {
	// canViewAccountSettingsPage: ({_user}: {_user: IUserFullData}): IKbProtectedItem => {
	// 	return {
	// 		requiredPermissions: [],
	// 		isVisible: true
	// 	};
	// },
	canViewChangePassword: ({
		_user,
		websiteSettings
	}: {
		_user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		return {
			isVisible: !!websiteSettings?.login_and_signup_section_visibility
		};
	},
	canViewChangeProfilePicture: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: !isSiteEmployer({user})
		};
	},
	canViewChangeSecuritySettings: ({
		_user,
		websiteSettings
	}: {
		_user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		return {
			isVisible: !websiteSettings?.enable_multi_factor_authentication_through_email
		};
	},
	canViewChangePrivacySettings: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const isJobseeker = isJobSeeker({userType: user.type});

		return {
			isVisible: isJobseeker
		};
	},
	canViewIntegrationSettings: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const isAdminUser = isAdmin({userType: user.type});

		return {
			isVisible: isAdminUser && !!websiteSettings?.microsoft_settings?.enabled
		};
	},
	canViewUpdateEmployerProfile: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		return {
			isVisible: isSiteEmployer({user})
		};
	},
	canViewLoginActivity: ({_user}: {_user: IUserFullData}): IKbProtectedItem => {
		return {
			requiredPermissions: [],
			isVisible: true
		};
	}
};
