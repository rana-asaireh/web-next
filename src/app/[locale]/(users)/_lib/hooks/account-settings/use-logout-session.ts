'use client';

import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUseLogoutParams, IUseLogoutReturn} from '@users/_lib/models/account-settings.interface';
import {Errors} from '@bloovo/web-core/models';

export const useLogoutSession = ({revalidateUrl}: IUseLogoutParams): IUseLogoutReturn => {
	const {error, setErrors, resetErrors} = useError();
	const {userFullData} = useCurrentUserContext();
	const [loading, setLoading] = useState(false);
	const [isOpenLogoutModal, {open: openModal, close: closeModal}] = useDisclosure(false);

	const handleLogout = async (sessionId?: string): Promise<void> => {
		if (!sessionId) return;
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(
				ACCOUNT_SETTINGS_APIS.LOGOUT_SESSION({
					userId: userFullData!._id,
					sessionId: sessionId!
				}),
				{
					method: 'PUT'
				}
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [revalidateUrl]
			});
			closeModal();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		openModal,
		closeModal,
		handleLogout,
		isOpenLogoutModal
	};
};
