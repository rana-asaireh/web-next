import {useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IRolesResponse} from '@users/_lib/models/admin-users-list.interface';

/**
 * Fetches and provides the Hiring Manager role ID.
 *
 * This hook loads the fixed "Hiring Manager" role from the roles API
 * and exposes its ID for use in role-based logic (e.g., toggling hiring manager fields).
 *
 * @returns Object containing hiringManagerRoleId (undefined while loading or if not found).
 */
export const useHiringManagerRole = (): {
	hiringManagerRoleId: string | undefined;
} => {
	// Stores the hiring manager role ID once fetched
	const [hiringManagerRoleId, setHiringManagerRoleId] = useState<string | undefined>(undefined);

	/**
	 * Fetches the Hiring Manager role from the API.
	 * Filters by name and selects the fixed (system) role.
	 */
	const loadHiringManagerRole = async () => {
		const result = await kbFetch<IRolesResponse>(`${ADMIN_USERS_APIS.GET_USERS_ROLES}&name=Hiring Manager`);
		// Find the fixed Hiring Manager role (system-defined, not custom)
		const hiringManagerRole = result?.docs?.find((role) => role.fixed);
		setHiringManagerRoleId(hiringManagerRole?._id);
	};

	// Fetch hiring manager role on mount
	useEffect(() => {
		loadHiringManagerRole();
	}, []);

	return {hiringManagerRoleId};
};
