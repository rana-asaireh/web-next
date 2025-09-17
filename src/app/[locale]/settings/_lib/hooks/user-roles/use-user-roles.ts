import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IUserRolesItemGetModel,
	IUserRolesList
} from '@settings/_lib/models/user-roles.interface';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useSearchParams} from 'next/navigation';
import {RECORD_STATUS_OPTIONS} from '@settings/_lib/constants/record-status.constants';
import {Errors} from '@bloovo/web-core/models';
import {useState} from 'react';
import {
	kbFetch,
	showSuccessToast,
	revalidateByBaseApiKeys
} from '@bloovo/web-core/utils';
import {useTranslations} from 'next-intl';

export const useUserRolesList = ({
	defaultStatus = RECORD_STATUS_OPTIONS.ACTIVE
}: {
	defaultStatus?: string;
}): {
	userRolesListData: IUserRolesList | undefined;
	isLoadingUserRolesList: boolean;
	userRolesListError: Errors | null;
	onClickDelete: (role: IUserRolesItemGetModel) => void;
	onClickRestore: (role: IUserRolesItemGetModel) => void;
	onClickEdit: (role: IUserRolesItemGetModel) => void;
	roleToDelete: IUserRolesItemGetModel | null;
	roleToRestore: IUserRolesItemGetModel | null;
	isDeleteModalOpen: boolean;
	isRestoreModalOpen: boolean;
	onConfirmDelete: () => void;
	onConfirmRestore: () => void;
	onCloseDeleteModal: () => void;
	onCloseRestoreModal: () => void;
	onClickAddButton: () => void;
} => {
	const t = useTranslations('user_roles_settings');
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('status')) params.append('status', defaultStatus);
	const queryString = params.toString();
	const [roleToDelete, setRoleToDelete] =
		useState<IUserRolesItemGetModel | null>(null);
	const [roleToRestore, setRoleToRestore] =
		useState<IUserRolesItemGetModel | null>(null);

	const apiUrl = `${ROLES_LINKS.GET_ALL_ROLES}?${queryString}&sort=fixed:desc`;
	const {
		data: userRolesListData,
		error: userRolesListError,
		isLoading: isLoadingUserRolesList
	} = useKbFetch<IUserRolesList>({
		url: apiUrl
	});

	const onClickDelete = (role: IUserRolesItemGetModel) => {
		setRoleToDelete(role);
	};
	const onClickRestore = (role: IUserRolesItemGetModel) => {
		setRoleToRestore(role);
	};
	const onClickEdit = (_role: IUserRolesItemGetModel) => {
		// TODO: will implement edit logic later
	};

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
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
		userRolesListData,
		isLoadingUserRolesList,
		userRolesListError,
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
