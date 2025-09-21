import {
	IUserRolesItemGetModel,
	IUseUserRolesActions
} from '@settings/_lib/models/user-roles.interface';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useState} from 'react';
import {
	kbFetch,
	showSuccessToast,
	revalidateByBaseApiKeys
} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/constants';

export const useUserRolesActions = (): IUseUserRolesActions => {
	const t = useTranslations('user_roles_settings');
	const router = useRouter();
	const locale = useLocale();
	const [roleToDelete, setRoleToDelete] =
		useState<IUserRolesItemGetModel | null>(null);
	const [roleToRestore, setRoleToRestore] =
		useState<IUserRolesItemGetModel | null>(null);
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();

	const onClickDelete = (role: IUserRolesItemGetModel) => {
		setRoleToDelete(role);
	};
	const onClickRestore = (role: IUserRolesItemGetModel) => {
		setRoleToRestore(role);
	};
	const onClickEdit = (role: IUserRolesItemGetModel) => {
		const test =
			`/${locale}/${SETTINGS_ROUTES.ROLES_SETTINGS_UPDATE}`.replace(
				'[id]',
				role._id
			);
		router.push(test);
	};

	const onClickAddButton = () => {
		router.push(`/${locale}/${SETTINGS_ROUTES.ROLES_SETTINGS_CREATE}`);
	};

	const onConfirmDelete = async () => {
		if (!roleToDelete) return;
		await kbFetch(`${ROLES_LINKS.DELETE_ROLE(roleToDelete._id)}`, {
			method: 'DELETE'
		});

		showSuccessToast({
			message: t('delete_success_message', {roleName: roleToDelete.name})
		});

		revalidateByBaseApiKeys({
			keysToRevalidate: [
				`${ROLES_LINKS.GET_ALL_ROLES}?${queryString}&sort=fixed:desc`
			],
			revalidate: true
		});

		setRoleToDelete(null);
	};

	const onConfirmRestore = async () => {
		if (!roleToRestore) return;
		await kbFetch(`${ROLES_LINKS.RESTORE_ROLE(roleToRestore._id)}`, {
			method: 'DELETE'
		});

		showSuccessToast({
			message: t('restore_success_message', {
				roleName: roleToRestore.name
			})
		});

		revalidateByBaseApiKeys({
			keysToRevalidate: [
				`${ROLES_LINKS.GET_ALL_ROLES}?${queryString}&sort=fixed:desc`
			],
			revalidate: true
		});

		setRoleToRestore(null);
	};

	const onCloseDeleteModal = () => {
		setRoleToDelete(null);
	};

	const onCloseRestoreModal = () => {
		setRoleToRestore(null);
	};

	return {
		onClickDelete,
		onClickRestore,
		onClickEdit,
		roleToDelete,
		roleToRestore,
		isDeleteModalOpen: !!roleToDelete,
		isRestoreModalOpen: !!roleToRestore,
		onConfirmDelete,
		onConfirmRestore,
		onCloseDeleteModal,
		onCloseRestoreModal,
		onClickAddButton
	};
};
