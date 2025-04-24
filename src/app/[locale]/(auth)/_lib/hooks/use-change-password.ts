import {useEffect, useState} from 'react';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {
	IChangePasswordPayload,
	IUseChangePasswordReturn
} from '@auth/_lib/models/change-password-payload.interface';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useRouter} from 'next/navigation';
import {Errors} from '@core/models/error.class';
import useError from '@hooks/use-error';
import {generateOptionsWithRecaptcha} from '@/core/utils/recaptcha';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {redirectToExpiredLinkActiviationCheckpoint} from '@auth/_lib/utils/expired-links';

export const useChangePassword = ({
	isFirstTime,
	userId,
	token
}: {
	isFirstTime: boolean;
	userId?: string;
	token?: string;
}): IUseChangePasswordReturn => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const router = useRouter();

	const {
		data: employeeConfirmationStatus,
		isLoading: employeeConfirmationStatusLoading
	} = useJbFetch<{hasPassword: boolean; hasConfirmation: boolean}>({
		url: `${API_LINKS.EMPLOYEE_CONFIRMATION_STATUS}?userId=${userId}&confirmationToken=${token}`,
		shouldHitApi: isFirstTime
	});

	useEffect(() => {
		if (employeeConfirmationStatus?.hasPassword) {
			redirectToExpiredLinkActiviationCheckpoint({router});
		}
	}, [employeeConfirmationStatus]);

	const handleChangePassword = async (
		payload: Omit<IChangePasswordPayload, 'token'>,
		token: string,
		isFirstTime: boolean,
		recaptchaToken: string
	): Promise<void> => {
		const url = `${isFirstTime ? API_LINKS.SET_PASSWORD : API_LINKS.CHANGE_PASSWORD}?token=${token}`;
		const {options} = generateOptionsWithRecaptcha({
			method: isFirstTime ? 'PATCH' : 'PUT',
			payload,
			recaptchaToken
		});
		await jbFetch(url, options);
	};

	const changePassword = async (
		payload: Omit<IChangePasswordPayload, 'token'>,
		token: string,
		isFirstTime = false,
		recaptchaToken: string
	): Promise<void> => {
		setLoading(true);
		resetErrors();
		try {
			await handleChangePassword(
				payload,
				token,
				isFirstTime,
				recaptchaToken
			);
			router.push(ROUTES.EMAIL_CHECKPOINT_PASSWORD_CHANGED);
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		employeeConfirmationStatusLoading,
		employeeConfirmationStatus,
		changePassword
	};
};
