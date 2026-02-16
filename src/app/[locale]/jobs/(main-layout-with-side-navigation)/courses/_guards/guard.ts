import {COURSES_PERMISSIONS} from '@locale/courses/_lib/permissions/courses.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessCoursesListPage = ({user}: {user: IUserFullData}): boolean => {
	const {requiredPermissions = []} = COURSES_PERMISSIONS.canViewCoursesListPage();

	return hasPermissions({requiredPermissions, userPermissions: user.permissions});
};
