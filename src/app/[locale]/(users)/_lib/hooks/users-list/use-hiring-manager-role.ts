import {useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {IRolesResponse} from '@settings/_lib/models/settings.users.interface';

export const useHiringManagerRole = (): {
	hiringManagerRoleId: string | undefined;
} => {
	const [hiringManagerRoleId, setHiringManagerRoleId] = useState<
		string | undefined
	>(undefined);

	useEffect(() => {
		const load = async () => {
			try {
				const result = await kbFetch<IRolesResponse>(
					USERS_SETTINGS_LINKS.GET_USERS_ROLES_FOR_FILTER
				);
				const hm = result?.docs?.find((r) => r.fixed);
				setHiringManagerRoleId(hm?._id);
			} catch {
				// ignore
			}
		};
		load();
	}, []);

	return {hiringManagerRoleId};
};
