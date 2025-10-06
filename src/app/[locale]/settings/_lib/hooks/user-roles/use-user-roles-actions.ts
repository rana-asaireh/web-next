import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';
import {useRouter} from 'next/navigation';
import {USERS_SETTINGS_ROUTES} from '../../constants/routes.constants';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const router = useRouter();
	const onClickEdit = (role: IUserRolesItemGetModel) => {
		// TODO: will implement edit logic later
		router.push(`${USERS_SETTINGS_ROUTES.USER_ROLES_UPDATE}/${role._id}`);
	};

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
		router.push(`${USERS_SETTINGS_ROUTES.USER_ROLES_CREATE}`);
	};

	return {
		onClickEdit,
		onClickAddButton
	};
};
