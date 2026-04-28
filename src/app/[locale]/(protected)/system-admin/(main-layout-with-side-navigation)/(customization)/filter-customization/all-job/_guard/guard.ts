import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';

export const isAllowedToAccessFilterCustomizationAllJobPage = ({user}: {user: IUserFullData}): boolean => {
	if (!user) return false;
	const {isVisible = false} = SYSTEM_ADMIN_PERMISSIONS.canViewFilterCustomizationAllJobPage({user});

	return isVisible;
};
