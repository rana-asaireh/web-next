import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';
import {useLocale} from 'next-intl';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const router = useRouter();
	const locale = useLocale();

	const onClickEdit = (role: IUserRolesItemGetModel) => {
		const redirectTo =
			`/${locale}/${SETTINGS_ROUTES.ROLES_SETTINGS_UPDATE}`.replace(
				'[id]',
				role._id
			);
		router.push(redirectTo);
	};

	const onClickAddButton = () => {
		router.push(`/${locale}/${SETTINGS_ROUTES.ROLES_SETTINGS_CREATE}`);
	};

	return {
		onClickEdit,
		onClickAddButton
	};
};
