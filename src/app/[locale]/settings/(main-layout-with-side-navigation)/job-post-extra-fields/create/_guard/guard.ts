import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessCreateJobExtraFields = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {requiredPermissions = []} =
		JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsCreate();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
