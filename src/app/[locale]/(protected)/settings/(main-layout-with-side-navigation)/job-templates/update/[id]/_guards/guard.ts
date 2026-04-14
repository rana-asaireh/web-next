import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserData} from '@users/_lib/models/user-data.interface';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@jobs/_lib/permissions/jobs.job-templete.permissions';

/**
 * Checks if the user is allowed to access the job templates update page
 * based on user permissions.
 *
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to update job templates.
 */
export const isAllowedToAccessJobTemplatesUpdate = ({user}: {user: IUserData}): boolean => {
	if (!user || !user?.permissions) return false;
	const {permissions} = user;

	return hasPermissions({
		requiredPermissions: USER_JOB_TEMPLATE_PERMISSIONS.canUpdateJobTemplates().requiredPermissions ?? [],
		userPermissions: permissions
	});
};
