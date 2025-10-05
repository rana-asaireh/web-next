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

	return {
		onClickEdit,
		onClickAddButton
	};
};
