import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useState} from 'react';
import {API_LINKS} from '../constants/apis';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {showSuccessToast, showWarningToast} from '@core/utils/notifications';
import {useSearchParams} from 'next/navigation';

export const useConfirmEmail = (): {
	loading: boolean;
	apiFeedback: {message: string; type: 'error' | 'success'} | null;
	confirmEmailWithToken: ({
		t,
		token,
		withSuccessToast
	}: {
		t: ITranslateFunction;
		token: string;
		withSuccessToast?: {title: string; message: string};
	}) => Promise<void>;
} => {
	const searchParams = useSearchParams();
	const [loading, setLoading] = useState(false);
	const [apiFeedback, setApiFeedback] = useState<{
		message: string;
		type: 'error' | 'success';
	} | null>(null);
	// isFirstTime is back with set password email link to differentiate
	// between forget password and set password for the first time (ex: employee)
	const isFirstTime = searchParams.get('isFirstTime');

	const confirmEmailWithToken = async ({
		t,
		token,
		withSuccessToast
	}: {
		t: ITranslateFunction;
		token: string;
		withSuccessToast?: {
			title: string;
			message: string;
		};
	}): Promise<void> => {
		const {title, message} =
			(withSuccessToast as {
				title: string;
				message: string;
			}) || {};
		setApiFeedback(null);
		setLoading(true);
		try {
			if (!isFirstTime) {
				await jbFetch<string>(
					`${API_LINKS.CONFIRM_CANDIDATE}?token=${token}`,
					{method: 'PUT'}
				);
				if (title) {
					showSuccessToast({
						title: t(title),
						message: t(message),
						t
					});
				}
			}
			setApiFeedback({message: t('email_confirmed'), type: 'success'});
			setLoading(false);
		} catch (error) {
			if (title) {
				showWarningToast({
					title: t('link_has_expired'),
					message: t('your_email_confirmation_link_already_expired'),
					t
				});
			}
			setApiFeedback({message: (error as Error)?.message, type: 'error'});
			setLoading(false);
		}
	};

	return {
		loading,
		apiFeedback,
		confirmEmailWithToken
	};
};
