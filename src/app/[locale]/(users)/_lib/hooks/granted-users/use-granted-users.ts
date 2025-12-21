import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {useSearchParams} from 'next/navigation';
import {IGrantedUsersListResponse, IUseGrantedUsers} from '@users/_lib/models/granted-users.interface';

export const useGrantedUsers = (): IUseGrantedUsers => {
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	if (!params.get('filter')) params.append('filter', 'active');
	if (!params.get('is_delegated')) params.append('is_delegated', 'true');
	const queryString = params.toString();
	const {
		data: grantedUsersListData,
		error: grantedUsersListError,
		isLoading: isLoadingGrantedUsersList
	} = useKbFetch<IGrantedUsersListResponse>({
		url: `${ADMIN_USERS_APIS.GET_USERS_LIST}?${queryString}`,
		swrOptions: {
			revalidateOnMount: true
		}
	});

	return {
		grantedUsersListData,
		isLoadingGrantedUsersList,
		grantedUsersListError
	};
};
