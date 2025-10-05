import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const onClickEdit = (_role: IUserRolesItemGetModel) => {
		// TODO: will implement edit logic later
	};

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
	};

	// 	if (!roleToRestore) return;
	// 	await kbFetch(`${ROLES_LINKS.RESTORE_ROLE(roleToRestore._id)}`, {
	// 		method: 'DELETE'
	// 	});

	// 	showSuccessToast({
	// 		message: t('restore_success_message', {
	// 			roleName: roleToRestore.name
	// 		})
	// 	});

	// 	await revalidateByBaseApiKeys({
	// 		keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES],
	// 		revalidate: true
	// 	});

	// 	setRoleToRestore(null);
	// };

	// const onCloseDeleteModal = () => {
	// 	setRoleToDelete(null);
	// };

	return {
		onClickEdit,
		onClickAddButton
	};
};
