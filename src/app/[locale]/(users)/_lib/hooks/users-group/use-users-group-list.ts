import {useMemo, useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USERS_GROUP_APIS} from '@users/_lib/constants/apis';
import {
	IUserGroupList,
	IUserGroup,
	IUserGroupModalState,
	IUsersGroupListReturn
} from '@users/_lib/models/users-group/users-group.interface';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const useUsersGroupList = ({
	queryString
}: {
	queryString?: string;
}): IUsersGroupListReturn => {
	const {data, isLoading: isLoadingUsersGroup} = useKbFetch<IUserGroupList>({
		url: USERS_GROUP_APIS.GET_USERS_GROUP({queryString})
	});
	const {userFullData} = useCurrentUserContext();

	const usersGroupList = useMemo(() => {
		if (!data) return undefined;

		return {
			...data,
			docs: data?.docs?.map((userGroup) => ({
				...userGroup,
				canDeleted: USERS_GROUP_PERMISSIONS.canDeleteUserGroup({
					user: userFullData as IUserFullData,
					userGroup
				}).isVisible,
				canRestore: USERS_GROUP_PERMISSIONS.canRestoreUserGroup({
					user: userFullData as IUserFullData,
					userGroup
				}).isVisible
			}))
		};
	}, [data, userFullData]);

	const [modalState, setModalState] = useState<IUserGroupModalState>({
		isOpen: false,
		userGroup: undefined
	});

	const openCreateModal = () => {
		setModalState({
			isOpen: true,
			userGroup: undefined
		});
	};

	const openEditModal = ({item}: {item: IUserGroup}) => {
		setModalState({
			isOpen: true,
			userGroup: item
		});
	};
	const closeModal = () => {
		setModalState((prev) => ({...prev, isOpen: false}));
	};

	return {
		usersGroupList,
		isLoadingUsersGroup,
		modalState,
		openCreateModal,
		openEditModal,
		closeModal
	};
};

export default useUsersGroupList;
