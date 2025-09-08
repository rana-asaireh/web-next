import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {
	IAdminUserData,
	IUserLightDataWithPermissions
} from '@users/_lib/models/user-data.interface';
import {THEME_PERMISSIONS} from '../permissions/theme.permissions';
import {isEmployerSystem} from '@users/_lib/utils/current-user';

export const isAllowedToAccessThemeSettings = ({
	user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	if (!user) return false;

	return (
		!isEmployerSystem({user: user as IAdminUserData}) &&
		hasPermissions({
			userPermissions: user.permissions,
			requiredPermissions: THEME_PERMISSIONS.THEME_LIST
		})
	);
};
