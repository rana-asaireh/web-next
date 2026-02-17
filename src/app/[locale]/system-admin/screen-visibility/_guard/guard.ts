import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {isSystemAdmin} from '@users/_lib/utils/user-type';

export const isAllowedToAccessScreenVisibilityPage = ({user}: {user: IUserFullData}): boolean => {
	if (!user) return false;
	const {allowedUserTypes = []} = SYSTEM_ADMIN_PERMISSIONS.canViewScreenVisibilityTab();

	return isSystemAdmin({userType: user.type, allowedUserTypes});
};
