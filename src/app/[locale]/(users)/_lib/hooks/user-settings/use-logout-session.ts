'use client';

import {useTransition} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {USER_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {IUseLogoutReturn} from '@users/_lib/models/user-settings.interface';
import {Errors} from '@bloovo/web-core/models';

export const useLogoutSession = (): IUseLogoutReturn => {
	const {error, setErrors, resetErrors} = useError();
	const [isPending, startTransition] = useTransition();
	const [isOpenLogoutModal, {open: openModal, close: closeModal}] = useDisclosure(false);

	const handleLogout = async (sessionId?: string): Promise<void> => {
		if (!sessionId) return;

		startTransition(async () => {
			resetErrors();

			try {
				await kbFetch(
					USER_SETTINGS_APIS.LOGOUT_SESSION({
						sessionId: sessionId!
					}),
					{
						method: 'PUT'
					}
				);
				await revalidateByBaseApiKeys({
					keysToRevalidate: [USER_SETTINGS_APIS.GET_LOGIN_ACTIVITY_LIST]
				});
				closeModal();
			} catch (error) {
				setErrors(error as Errors);
			}
		});
	};

	return {
		isPending,
		error,
		openModal,
		closeModal,
		handleLogout,
		isOpenLogoutModal
	};
};
