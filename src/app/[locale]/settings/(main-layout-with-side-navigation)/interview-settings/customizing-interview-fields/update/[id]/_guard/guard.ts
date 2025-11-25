import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.interview-extra-fields.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessInterviewSettingsUpdateCustomizingField = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {requiredPermissions = []} =
		INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS.canViewInterviewSettingsUpdateCustomizingField();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
