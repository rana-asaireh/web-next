import {INavItem} from '@theme/_lib/components/kb-main-layout/models/kb-main-layout.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';

const canAccessItem = (item: INavItem, user: IUserFullData): boolean => {
	const {requiredPermissions, requiredRoles, allowedUserTypes, isVisible} = item;

	if (isVisible) return true;

	const userPermissions = user.permissions ?? [];

	const hasValidPermission = requiredPermissions?.length && hasPermissions({requiredPermissions, userPermissions});

	const hasValidRole = requiredRoles?.length && hasRoles({requiredRoles, userRoles: user.roles});

	const hasValidType = allowedUserTypes?.length && allowedUserTypes.includes(user.type as string);

	return !!(hasValidPermission || hasValidRole || hasValidType);
};

export const findFirstAccessibleRoute = (items: INavItem[], user: IUserFullData): string | undefined => {
	for (const item of items) {
		if (!canAccessItem(item, user)) continue;

		if (item.route) return item.route;

		if (item.subItems?.length) {
			const subRoute = findFirstAccessibleRoute(item.subItems, user);
			if (subRoute) return subRoute;
		}
	}

	return undefined;
};
