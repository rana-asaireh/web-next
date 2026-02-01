'use client';

import {useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const useChangePrivacySettings = (): {
	loading: boolean;
	withdrawConsent: (password: string) => Promise<void>;
	deleteAccount: (password: string) => Promise<void>;
	user: IUserFullData | undefined;
} => {
	const {userFullData} = useCurrentUserContext();
	const [loading, setLoading] = useState(false);
	const withdrawConsent = async (password: string): Promise<void> => {
		setLoading(true);
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(ACCOUNT_SETTINGS_APIS.WITHDRAW_CONSENT, {
				method: 'PUT',
				payload: {
					undo: false,
					password: encryptedPassword
				}
			});
			await logout();
		} catch (error) {
			setLoading(false);
			throw error;
		}
	};

	const deleteAccount = async (password: string): Promise<void> => {
		setLoading(true);
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(ACCOUNT_SETTINGS_APIS.DELETE_ACCOUNT, {
				method: 'DELETE',
				payload: {
					password: encryptedPassword
				}
			});
			await logout();
		} catch (error) {
			setLoading(false);
			throw error;
		}
	};

	return {
		loading,
		withdrawConsent,
		deleteAccount,
		user: userFullData
	};
};
