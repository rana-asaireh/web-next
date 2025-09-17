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
	isDeleteModalOpen: boolean;
	onConfirmDelete: () => void;
	onCloseDeleteModal: () => void;
	onClickAddButton: () => void;
} => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('status')) params.append('status', defaultStatus);
	const queryString = params.toString();
	const [roleToDelete, setRoleToDelete] =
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
	const onClickRestore = (_role: IUserRolesItemGetModel) => {
		// TODO: will implement restore logic later
	};
	const onClickEdit = (_role: IUserRolesItemGetModel) => {
		// TODO: will implement edit logic later
	};

	const onClickAddButton = () => {
		// TODO: Add logic to add new role
	};

	const onConfirmDelete = () => {
		if (!roleToDelete) return;
		// TODO: will implement delete logic later
		setRoleToDelete(null);
	};

	const onCloseDeleteModal = () => {
		setRoleToDelete(null);
	};

	return {
		userRolesListData,
		isLoadingUserRolesList,
		userRolesListError,
		onClickDelete,
		onClickRestore,
		onClickEdit,
		roleToDelete,
		isDeleteModalOpen: !!roleToDelete,
		onConfirmDelete,
		onCloseDeleteModal,
		onClickAddButton
	};
};
