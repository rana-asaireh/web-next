import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessInterviewSettingsCreateCustomizingField = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {requiredPermissions = []} =
		INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsCreateCustomizingField();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
