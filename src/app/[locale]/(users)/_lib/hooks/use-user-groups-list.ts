import {useState, useCallback} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {USER_GROUPS_APIS} from '../constants/apis';
import {
	IUserGroupList,
	IUserGroup,
	IUserGroupModalState,
	IUserGroupsListReturn
} from '../models/user-group.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';

const useUserGroupsList = ({
	queryString
}: {
	queryString?: string;
}): IUserGroupsListReturn => {
	const {data, isLoading: isLoadingUserGroups} = useKbFetch<IUserGroupList>({
		url: USER_GROUPS_APIS.GET_USER_GROUPS({queryString}),
		swrOptions: {keepPreviousData: true}
	});

	// Modal state
	const [modalState, setModalState] = useState<IUserGroupModalState>({
		isOpen: false,
		userGroup: undefined
	});

	// Modal handlers
	const openCreateModal = useCallback(() => {
		setModalState({
			isOpen: true,
			userGroup: undefined
		});
	}, []);

	const openEditModal = ({item}: {item: IKbListCardItem}) => {
		setModalState({
			isOpen: true,
			userGroup: item as unknown as IUserGroup
		});
	};

	const closeModal = useCallback(() => {
		setModalState((prev) => ({...prev, isOpen: false}));
	}, []);

	return {
		userGroups: data,
		isLoadingUserGroups,
		modalState,
		openCreateModal,
		openEditModal,
		closeModal
	};
};

export default useUserGroupsList;
