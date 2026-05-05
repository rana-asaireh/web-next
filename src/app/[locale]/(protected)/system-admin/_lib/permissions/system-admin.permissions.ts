import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isSystemAdmin} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const SYSTEM_ADMIN_PERMISSIONS = {
	canViewWebsiteSettingsTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM],
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewTechnicalSupportTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewCurrencyRateTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canCreateCurrencyExchange: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canUpdateCurrencyExchange: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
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
	canViewFilterCustomizationPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewJobCustomizationAddJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewJobCustomizationSuggestJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canUpdateJobCustomizationAddJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canUpdateJobCustomizationSuggestJobPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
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
