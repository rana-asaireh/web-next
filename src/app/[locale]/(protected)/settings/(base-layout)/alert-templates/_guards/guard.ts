import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {ALERT_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.alert-templates.permssions';

export const isAllowedToAccessAlertTemplates = ({user}: {user: IUserFullData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {requiredPermissions = []} = ALERT_TEMPLATES_PERMISSIONS.canViewAlertTemplates();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
