import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ROLES_PERMISSIONS_APIS} from '../constants/apis';
import {IEmployeePermission} from '../models/roles-permissions.interface';

const useEmployeePermissions = (): {
	generalPermissions: IEmployeePermission[] | undefined;
	loading: boolean;
} => {
	const {data, isLoading} = useKbFetch<IEmployeePermission[]>({
		url: ROLES_PERMISSIONS_APIS.GET_GENERAL_PERMISSIONS
	});

	return {
		generalPermissions: data,
		loading: isLoading
	};
};

export default useEmployeePermissions;
