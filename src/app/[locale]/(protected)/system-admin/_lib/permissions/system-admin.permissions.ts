import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isSystemAdmin} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const SYSTEM_ADMIN_PERMISSIONS = {
	canViewWebsiteSettingsPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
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
	canViewSmsSettingsTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewLoginProvidersTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.SYSTEM]
	}),
	canViewFormBuilderPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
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
	canViewEmailLogPage: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canExportEmailLogToExcel: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	}),
	canViewScreenVisibilityTab: ({user}: {user: IUserFullData}): IKbProtectedItem => ({
		isVisible: isSystemAdmin({userType: user.type})
	})
};
