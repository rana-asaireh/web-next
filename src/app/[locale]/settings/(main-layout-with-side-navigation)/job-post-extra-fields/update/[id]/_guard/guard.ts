import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessUpdateJobExtraFields = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {requiredPermissions = []} =
		JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsUpdate();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
