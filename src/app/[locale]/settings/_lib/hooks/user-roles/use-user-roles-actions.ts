import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@/app/[locale]/(core-adapter)/_lib/utils/general';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const router = useRouter();

	const onClickEdit = (role: IUserRolesItemGetModel) => {
		const redirectTo = getRouteWithLocale({
			route: SETTINGS_ROUTES.USER_ROLES_UPDATE
		}).replace('[id]', role._id);
		router.push(redirectTo);
	};

	const onClickAddButton = () => {
		const redirectTo = getRouteWithLocale({
			route: SETTINGS_ROUTES.USER_ROLES_CREATE
		});
		router.push(redirectTo);
	};

	return {
		onClickEdit,
		onClickAddButton
	};
};
