import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {isAllowedUserTypeToPerformActions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessSystemLanguagesPage = ({user}: {user: IUserFullData}): boolean => {
	const {type: userType} = user || {};
	const {allowedUserTypes = []} = SYSTEM_ADMIN_PERMISSIONS.canViewLanguagesTab();

	return isAllowedUserTypeToPerformActions({
		userTypes: allowedUserTypes,
		userType
	});
};
