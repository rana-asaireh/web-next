import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';
import {ACCOUNT_SETTINGS_APIS} from '@users/_lib/constants/apis';
import {ILoginActivityResponse, ISession} from '@users/_lib/models/account-settings.interface';
import {useCurrentUserContext} from '@providers/current-user-provider';

export const useLoginActivity = (): {
	loading: boolean;
	error: Errors | null;
	sessions: ISession[];
	totalPages: number;
	currentPage: number;
	getLoginActivityList: ({page}: {page: number}) => Promise<void>;
	logoutSession: ({sessionId}: {sessionId: string}) => Promise<void>;
	logoutAllSessions: () => Promise<void>;
} => {
	const [loading, setLoading] = useState(false);
	const [sessions, setSessions] = useState<ISession[]>([]);
	const [totalPages, setTotalPages] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);
	const {error, setErrors, resetErrors} = useError();
	const {userFullData} = useCurrentUserContext();
	const getLoginActivityList = async ({page}: {page: number}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		setLoading(true);
		try {
			const data = await kbFetch<ILoginActivityResponse>(
				ACCOUNT_SETTINGS_APIS.GET_LOGIN_ACTIVITY({
					userId: userFullData._id,
					page
				})
			);
			setSessions(data?.docs || []);
			setTotalPages(data?.totalPages || 0);
			setCurrentPage(page);
			setLoading(false);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};
	const logoutSession = async ({sessionId}: {sessionId: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		setLoading(true);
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
			// Refresh the list after logout
			await getLoginActivityList({page: currentPage});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};
	const logoutAllSessions = async (): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		setLoading(true);
		try {
			await kbFetch(
				ACCOUNT_SETTINGS_APIS.LOGOUT_ALL_SESSIONS({
					userId: userFullData._id
				}),
				{
					method: 'PUT'
				}
			);
			// Refresh the list after logout
			await getLoginActivityList({page: currentPage});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		sessions,
		totalPages,
		currentPage,
		getLoginActivityList,
		logoutSession,
		logoutAllSessions
	};
};
