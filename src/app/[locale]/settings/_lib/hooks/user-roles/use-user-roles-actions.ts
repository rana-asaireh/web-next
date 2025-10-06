import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const onClickEdit = (role: IUserRolesItemGetModel) => {
		// TODO: will implement edit logic later
		window.location.href = `https://staging.hyrddsa.com/admin/roles/update/${role._id}`;
	};

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
		window.location.href = 'https://staging.hyrddsa.com/admin/roles/create';
	};

	return {
		onClickEdit,
		onClickAddButton
	};
};
