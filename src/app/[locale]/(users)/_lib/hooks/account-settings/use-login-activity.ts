'use client';

import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {ILoginActivityResponse, ISession} from '@users/_lib/models/account-settings.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';

export const useLoginActivity = ({
	queryString
}: {
	queryString: string;
}): {
	loading: boolean;
	error: Errors | null;
	sessions: ISession[];
	totalPages: number;
	currentPage: number;
	logoutModalOpened: boolean;
	isLogoutAll: boolean;
	handleLogout: (sessionId: string) => void;
	handleLogoutAll: () => void;
	handleCloseModal: () => void;
	handleSubmit: () => Promise<void>;
} => {
	const {error, setErrors, resetErrors} = useError();
	const {userFullData} = useCurrentUserContext();
	const params = new URLSearchParams(queryString);
	const page = parseInt(params.get('page') || '1', 10);
	const urlParams = new URLSearchParams(queryString);
	urlParams.set('page', page.toString());
	urlParams.set('sort', 'created_at:-1');
	const url = userFullData?._id ? `/users/${userFullData._id}/user-session?${urlParams.toString()}` : null;
	const {
		data,
		error: fetchError,
		isLoading
	} = useKbFetch<ILoginActivityResponse>({
		url: url || '',
		shouldHitApi: !!url
	});
	const sessions = data?.docs || [];
	const totalPages = data?.totalPages || 0;
	const currentPage = data?.page || page;
	const [logoutModalOpened, {open: openLogoutModal, close: closeLogoutModal}] = useDisclosure(false);
	const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
	const [isLogoutAll, setIsLogoutAll] = useState(false);

	const logoutSession = async ({sessionId}: {sessionId: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			await kbFetch(
				ACCOUNT_SETTINGS_APIS.LOGOUT_SESSION({
					userId: userFullData._id,
					sessionId
				}),
				{
					method: 'PUT'
				}
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [url || '']
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};
	const logoutAllSessions = async (): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			await kbFetch(
				ACCOUNT_SETTINGS_APIS.LOGOUT_ALL_SESSIONS({
					userId: userFullData._id
				}),
				{
					method: 'PUT'
				}
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [url || '']
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const handleLogout = (sessionId: string): void => {
		setSelectedSessionId(sessionId);
		setIsLogoutAll(false);
		openLogoutModal();
	};
	const handleLogoutAll = (): void => {
		setSelectedSessionId(null);
		setIsLogoutAll(true);
		openLogoutModal();
	};
	const handleCloseModal = (): void => {
		closeLogoutModal();
		setSelectedSessionId(null);
		setIsLogoutAll(false);
	};
	const handleSubmit = async (): Promise<void> => {
		if (isLogoutAll) {
			await logoutAllSessions();
		} else if (selectedSessionId) {
			await logoutSession({sessionId: selectedSessionId});
		}
		handleCloseModal();
	};

	return {
		loading: isLoading,
		error: error || fetchError,
		sessions,
		totalPages,
		currentPage,
		logoutModalOpened,
		isLogoutAll,
		handleLogout,
		handleLogoutAll,
		handleCloseModal,
		handleSubmit
	};
};
