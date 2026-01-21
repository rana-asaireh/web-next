import {isAllowedUserTypeToPerformActions} from '@/app/[locale]/(users)/_lib/utils/user-permissions';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access Subscription Expiry settings page.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access Subscription Expiry settings.
 */
export const isAllowedToAccessSubscriptionExpirySettings = ({user}: {user: IUserFullData}): boolean => {
	const {type: userType} = user || {};
	const {allowedUserTypes = []} = SYSTEM_ADMIN_PERMISSIONS.canViewSubscriptionExpiry();

	return isAllowedUserTypeToPerformActions({
		userTypes: allowedUserTypes,
		userType
	});
};
