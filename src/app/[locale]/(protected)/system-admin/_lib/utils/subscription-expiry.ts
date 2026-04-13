import {IRole} from '@users/_lib/models/user-data.interface';

// Method to check if the user role is one of the required roles
export const hasRolesById = ({
	requiredRoles = [],
	userRoles = []
}: {
	requiredRoles: string[];
	userRoles: IRole[];
}): boolean => {
	const userRoleIds = new Set(userRoles?.map((role) => role?._id).filter(Boolean));

	return requiredRoles.some((roleId) => userRoleIds.has(roleId));
};
