import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isAllowedUserTypeToPerformActions} from '@users/_lib/utils/user-permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {ISubscriptionExpiry} from '@system-admin/_lib/models/subscription-expiry.interface';
import {hasRolesById} from '@system-admin/_lib/utils/subscription-expiry';

export const SUBSCRIPTION_EXPIRY_PERMISSIONS = {
	canViewSubscriptionExpiry: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {
			enable_expired_system,
			notification_enabled,
			roles: requiredRoles = []
		} = (websiteSettings?.subscription_expiry as ISubscriptionExpiry) || {};
		const {roles: userRoles, type: userType} = user || {};
		const showSubscriptionExpiry = notification_enabled && enable_expired_system;
		const hasRolesSubscriptionExpiryData =
			userRoles &&
			hasRolesById({
				userRoles,
				requiredRoles
			});
		const isAllowedUserTypeToSubscriptionExpiryData =
			userType &&
			isAllowedUserTypeToPerformActions({
				userType,
				userTypes: [USER_TYPE.SYSTEM]
			});

		return {
			isVisible:
				showSubscriptionExpiry && (isAllowedUserTypeToSubscriptionExpiryData || hasRolesSubscriptionExpiryData)
		};
	}
};
