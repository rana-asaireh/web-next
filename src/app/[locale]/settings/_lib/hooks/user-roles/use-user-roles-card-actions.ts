import {useCallback} from 'react';
import {useTranslations} from 'next-intl';

import {
	kbFetch,
	revalidateByBaseApiKeys,
	showSuccessToast
} from '@bloovo/web-core/utils';

import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IUserRolesItemGetModel} from '@settings/_lib/models/user-roles.interface';
import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/roles.permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

export const useUserRolesCardActions = ({
	role
}: {
	role: IUserRolesItemGetModel;
}): {
	t: ReturnType<typeof useTranslations>;
	requiredPermissions: {
		add: string[];
		edit: string[];
		deleteRestore: string[];
	};
	hasPermission: ({
		requiredPermissions
	}: {
		requiredPermissions: string[];
	}) => boolean;
	isAllowedUserTypeToPerformAction: ({
		userTypes
	}: {
		userTypes: string[];
	}) => boolean;
	handleClickDeleteOrRestore: ({
		actionType
	}: {
		actionType: string;
	}) => Promise<void>;
} => {
	const t = useTranslations('user_roles_settings');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const requiredPermissions = {
		add: [],
		edit:
			ROLES_PERMISSIONS.canViewUserRolesUpdateActionButton()
				.requiredPermissions ?? [],
		deleteRestore:
			ROLES_PERMISSIONS.canViewUserRolesDeleteActionButton()
				.requiredPermissions ?? []
	};

	const handleClickDeleteOrRestore = useCallback(
		async ({actionType}: {actionType: string}) => {
			if (actionType === 'delete') {
				await kbFetch(`${ROLES_LINKS.DELETE_ROLE(role._id)}`, {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('delete_success_message', {roleName: role.name})
				});
			} else {
				await kbFetch(`${ROLES_LINKS.RESTORE_ROLE(role._id)}`, {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('restore_success_message', {roleName: role.name})
				});
			}
			revalidateByBaseApiKeys({
				keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES],
				revalidate: true
			});
		},
		[role._id, role.name, t]
	);

	return {
		t,
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleClickDeleteOrRestore
	};
};
