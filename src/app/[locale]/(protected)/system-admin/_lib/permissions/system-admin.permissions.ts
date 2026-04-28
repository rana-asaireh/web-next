import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isSystemAdmin} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const SYSTEM_ADMIN_PERMISSIONS = {
	canViewWebsiteSettingsTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewTechnicalSupportTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewCurrencyRateTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewEditLandingPageTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewSmsSettingsTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewLoginProvidersTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewFormBuilderTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewLanguagesTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewSubscriptionExpiry: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewCustomizationTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewFilterCustomizationAllJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewFilterCustomizationMyJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canUpdateFilterCustomizationAllJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canUpdateFilterCustomizationMyJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewJobCustomizationPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewCvCustomizationPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewEmailLogTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewScreenVisibilityTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	})
};
