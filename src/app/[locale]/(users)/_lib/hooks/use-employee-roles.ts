import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ROLES_PERMISSIONS_APIS} from '@users/_lib/constants/apis';
import {IEmployeeRole} from '@users/_lib/models/roles-permissions.interface';
import {ACCOUNT_ADMIN} from '@users/_lib/constants/constants';

const useEmployeeRoles = (): {
	roles: IEmployeeRole[] | undefined;
	loading: boolean;
	allRolesPermissions: string[];
	getRolesPermissions: ({roleIds}: {roleIds: string[]}) => {
		rolesPermissions: string[];
		isAdmin: boolean;
	};
} => {
	const {data, isLoading} = useKbFetch<IEmployeeRole[]>({
		url: ROLES_PERMISSIONS_APIS.GET_ROLES
	});

	// Extract all permissions keys from roles
	const allRolesPermissions = data
		? [
			...new Set(
				data.flatMap((role) =>
					role.permissions.map((permission) => permission._id)
				)
			)
		]
		: [];

	// Function to get permissions and check admin status based on role IDs
	const getRolesPermissions = ({
		roleIds
	}: {
		roleIds: string[];
	}): {rolesPermissions: string[]; isAdmin: boolean} => {
		if (!data || !roleIds?.length)
			return {rolesPermissions: [], isAdmin: false};

		let isAdmin = false;
		const rolesPermissions = roleIds.flatMap((roleId) => {
			const role = data?.find(({_id}) => _id === roleId);
			if (role?.key === ACCOUNT_ADMIN) isAdmin = true;

			return role?.permissions?.map(({key}) => key) || [];
		});

		return {rolesPermissions, isAdmin};
	};

	return {
		roles: data,
		loading: isLoading,
		allRolesPermissions,
		getRolesPermissions
	};
};

export default useEmployeeRoles;
