import {useState} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USERS_GROUP_APIS} from '@users/_lib/constants/apis';
import {
	IUserGroupList,
	IUserGroup,
	IUserGroupModalState,
	IUsersGroupListReturn
} from '@users/_lib/models/users-group/users-group.interface';

const useUsersGroupList = ({
	queryString
}: {
	queryString?: string;
}): IUsersGroupListReturn => {
	const {data: usersGroupList, isLoading: isLoadingUsersGroup} =
		useKbFetch<IUserGroupList>({
			url: USERS_GROUP_APIS.GET_USERS_GROUP({queryString})
		});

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
