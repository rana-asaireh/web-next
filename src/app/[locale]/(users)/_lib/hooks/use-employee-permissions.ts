import useJbFetch from '@/core/hooks/use-jb-fetch';
import {ROLES_PERMISSIONS_APIS} from '../constants/apis';
import {IEmployeePermission} from '../models/roles-permissions.interface';

const useEmployeePermissions = (): {
	generalPermissions: IEmployeePermission[] | undefined;
	loading: boolean;
} => {
	const {data, isLoading} = useJbFetch<IEmployeePermission[]>({
		url: ROLES_PERMISSIONS_APIS.GET_GENERAL_PERMISSIONS
	});

	return {
		generalPermissions: data,
		loading: isLoading
	};
};

export default useEmployeePermissions;
