'use client';

import {useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '../constants/constants';
import {useLocale} from 'next-intl';

interface ICreateRolePayload {
	name: string;
	permissions: {_id: string}[];
}

interface IUseCreateRole {
	createRole: (payload: ICreateRolePayload) => Promise<void>;
	isLoading: boolean;
	error: Error | null;
}

export const useCreateRole = (): IUseCreateRole => {
	const locale = useLocale();
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	const router = useRouter();

	const createRole = async (payload: ICreateRolePayload): Promise<void> => {
		setIsLoading(true);
		setError(null);
		try {
			await kbFetch(ROLES_LINKS.CREATE_ROLE, {
				method: 'POST',
				payload
			});
			router.push(`/${locale}${SETTINGS_ROUTES.ROLES_SETTINGS}`);
		} catch (e) {
			setError(e as Error);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		createRole,
		isLoading,
		error
	};
};
