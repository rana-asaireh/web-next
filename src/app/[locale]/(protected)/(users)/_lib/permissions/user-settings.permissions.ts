import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isSiteEmployer} from '@users/_lib/utils/user-type';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isAdmin, isJobSeeker, isSystemAdmin} from '@users/_lib/utils/user-type';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const USER_SETTINGS_PERMISSIONS = {
	canViewChangePassword: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const loginAndSignupSectionVisible = !!websiteSettings?.login_and_signup_section_visibility;
		const separateUsersLoginEnabled = !!websiteSettings?.separate_users_login_enabled;
		const adminLoginHideEmailPassword = !!websiteSettings?.admin_login_hide_email_password;
		const shouldHideChangePasswordForAdminOrSystem =
			(separateUsersLoginEnabled && adminLoginHideEmailPassword) || !separateUsersLoginEnabled;
		const isJobSeekerOrAgencyOrClientUser =
			isJobSeeker({userType: user?.type}) || user?.type === USER_TYPE.AGENCY || user?.type === USER_TYPE.COMPANY;
		const isAdminOrSystemUser = isAdmin({userType: user?.type}) || isSystemAdmin({userType: user?.type});

		return {
			isVisible:
				!(isAdminOrSystemUser && shouldHideChangePasswordForAdminOrSystem) &&
				!(isJobSeekerOrAgencyOrClientUser && !loginAndSignupSectionVisible)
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
			isVisible: true
		};
	}
};
