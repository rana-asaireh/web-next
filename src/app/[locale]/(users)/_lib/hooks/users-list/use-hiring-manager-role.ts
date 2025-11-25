import {useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IRolesResponse} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';

export const useHiringManagerRole = (): {
	hiringManagerRoleId: string | undefined;
} => {
	const [hiringManagerRoleId, setHiringManagerRoleId] = useState<
		string | undefined
	>(undefined);

	const loadHiringManagerRole = async () => {
		const result = await kbFetch<IRolesResponse>(
			`${ADMIN_USERS_APIS.GET_USERS_ROLES}&name=Hiring Manager`
		);
		const hiringManagerRole = result?.docs?.find((role) => role.fixed);
		setHiringManagerRoleId(hiringManagerRole?._id);
	};

	useEffect(() => {
		loadHiringManagerRole();
	}, []);

	return {hiringManagerRoleId};
};
