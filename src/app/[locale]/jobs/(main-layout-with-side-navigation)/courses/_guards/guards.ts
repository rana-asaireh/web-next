import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/course.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

/**
 * Checks if the user is allowed to access courses list based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access courses list page.
 */

export const isAllowedToAccessCoursesList = ({user}: {user: IUserFullData}): boolean => {
	if (user) {
		const {permissions} = user;

		return hasPermissions({
			requiredPermissions: COURSES_PERMISSIONS.canViewCoursesList().requiredPermissions ?? [],
			userPermissions: permissions
		});
	}

	return false;
};
