import {useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {USERS_SETTINGS_LINKS} from '@users/_lib/constants/apis';
import {IRolesResponse} from '@users/_lib/models/users-list.interface';

export const useHiringManagerRole = (): {
	hiringManagerRoleId: string | undefined;
} => {
	const [hiringManagerRoleId, setHiringManagerRoleId] = useState<
		string | undefined
	>(undefined);

	useEffect(() => {
		const loadHiringManagerRole = async () => {
			const result = await kbFetch<IRolesResponse>(
				`${USERS_SETTINGS_LINKS.GET_USERS_ROLES_FOR_FILTER}&name=Hiring Manager`
			);
			const hiringManagerRole = result?.docs?.find((role) => role.fixed);
			setHiringManagerRoleId(hiringManagerRole?._id);
		};
		loadHiringManagerRole();
	}, []);

	return {hiringManagerRoleId};
};
