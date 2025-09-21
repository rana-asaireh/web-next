'use client';

import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';

export function useRoleCardPermissionGates(): {
	hasPermission: ReturnType<
		typeof useLoggedInUserPermissions
	>['hasPermission'];
	isAllowedUserTypeToPerformAction: ReturnType<
		typeof useLoggedInUserPermissions
	>['isAllowedUserTypeToPerformAction'];
	} {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	return {hasPermission, isAllowedUserTypeToPerformAction};
}
