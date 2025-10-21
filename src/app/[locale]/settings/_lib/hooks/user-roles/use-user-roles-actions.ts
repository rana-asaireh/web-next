import {
	IUserRoleActionsHookResult,
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {TranslationValues, useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {ROLES_PERMISSIONS} from '@settings/_lib/permissions/settings.roles.permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {TranslationFunction} from '@bloovo/web-core/ui';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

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

export const useUserRolesCardActions = ({
	role
}: {
	role: IUserRolesItemGetModel;
}): IUserRoleActionsHookResult => {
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

	async function handleRoleAction({actionType}: {actionType: string}) {
		const actions = userRoleCardActions(role, t);
		await actions[actionType as keyof typeof actions]();

		await revalidateByBaseApiKeys({
			keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES]
		});
	}

	function userRoleCardActions(
		role: IUserRolesItemGetModel,
		t: TranslationFunction
	) {
		return {
			delete: async () => {
				await kbFetch(ROLES_LINKS.DELETE_USER_ROLE(role._id), {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('delete_success_message', {roleName: role.name})
				});
			},
			restore: async () => {
				await kbFetch(ROLES_LINKS.RESTORE_USER_ROLE(role._id), {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('restore_success_message', {roleName: role.name})
				});
			}
		};
	}

	const getModalTranslations = (key: string, values?: TranslationValues) => {
		const overrides: Record<string, () => string> = {
			delete_content: () => t('delete_content', {roleName: role.name}),
			restore_content: () => t('restore_content', {roleName: role.name})
		};

		return (
			overrides[key]?.() ??
			t(key as never, values as {[key: string]: string})
		);
	};

	return {
		t,
		requiredPermissions,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		handleRoleAction,
		getModalTranslations
	};
};
