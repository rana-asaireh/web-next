import {IUserLightDataWithPermissions} from '@/app/[locale]/(users)/_lib/models/user-data.interface';

// TODO: TODO: (Needs Discussion):
// The 'permissions' key in localStorage is currently saving roles, not just permissions.
// We Should Update it to store only array of permission objects.

export const isAllowedToAccessThemeSettings = ({
	user
}: {
	user: IUserLightDataWithPermissions;
}): boolean => {
	if (!user) return false;

	// TODO: (Needs Discussion):
	// Permissions are not directly on the user object — they are nested inside user.roles[],
	// where each role object has a `permissions` property (array of { _id, name }).
	// We need to decide:
	// - How to normalize/flatten these role-based permissions for consistent access checks.
	// - Whether to transform them into a plain array of permission names in a provider,
	//   or handle them directly in each helper function.
	// - Where this transformation logic should live (utils vs. context/provider).
	//
	// Example of intended usage (once permissions are normalized):
	// return hasPermission({
	//   permission: USER_PERMISSIONS.THEME_SETTINGS_LIST,
	//   userPermissions: user?.permissions || []
	// });

	return true;
};
