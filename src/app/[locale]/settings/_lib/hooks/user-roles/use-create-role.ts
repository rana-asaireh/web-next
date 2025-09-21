'use client';

import {useState} from 'react';
import {kbFetch, showDangerToast} from '@bloovo/web-core/utils';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '../../constants/constants';
import {useLocale, useTranslations} from 'next-intl';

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
	const t = useTranslations('user_roles_settings');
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
		} catch (e: unknown) {
			setError(e as Error);
			if (
				typeof e === 'object' &&
				e !== null &&
				'status_code' in e &&
				e.status_code === 422
			) {
				showDangerToast({
					message: t('role_already_exists')
				});
			}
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
