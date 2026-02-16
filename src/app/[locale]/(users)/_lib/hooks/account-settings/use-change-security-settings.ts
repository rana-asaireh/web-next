'use client';

import {useTransition} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {mutate} from 'swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {
	IEnableMultiFactorAuthenticationResponse,
	IUseChangeSecuritySettingsParams,
	IUseChangeSecuritySettingsHandlersReturn
} from '@users/_lib/models/account-settings.interface';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import {useMfaVerificationModal} from './use-mfa-verification-modal';

export const useChangeSecuritySettingsHandlers = ({
	t
}: IUseChangeSecuritySettingsParams): IUseChangeSecuritySettingsHandlersReturn => {
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const {userFullData} = useCurrentUserContext();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.VERIFY_TOKEN
	});
	const {
		opened: mfaModalOpened,
		open: openMfaModal,
		close: closeMfaModal,
		qrCode,
		setQrCode,
		isDisable: isDisableAction,
		setIsDisable
	} = useMfaVerificationModal();
	const isMfaEnabled = !!userFullData?.multi_factor_authentication_enabled;

	const enableMultiFactorAuthentication = async (): Promise<IEnableMultiFactorAuthenticationResponse | undefined> => {
		resetErrors();
		try {
			const data = await kbFetch<IEnableMultiFactorAuthenticationResponse>(
				ACCOUNT_SETTINGS_APIS.ENABLE_MULTI_FACTOR_AUTHENTICATION,
				{
					method: 'PUT',
					payload: {
						user: userFullData
					}
				}
			);

			return data;
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const disableMultiFactorAuthentication = async ({code}: {code: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			await kbFetch(ACCOUNT_SETTINGS_APIS.DISABLE_MULTI_FACTOR_AUTHENTICATION, {
				method: 'PUT',
				payload: {
					id: userFullData._id,
					code
				}
			});

			startTransition(() => {
				showSuccessToast({
					message: t('multi_factor_authentication_disabled_successfully')
				});
			});
			// Update user data without page refresh
			await mutate(CURRENT_USER_APIS.ME);
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const verifyMultiFactorAuthentication = async ({code, token}: {code: string; token: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			const trimmedCode = code?.trim() || '';
			await kbFetch(ACCOUNT_SETTINGS_APIS.VERIFY_MULTI_FACTOR_AUTHENTICATION, {
				method: 'PUT',
				payload: {
					id: userFullData._id,
					code: trimmedCode,
					token
				}
			});

			startTransition(() => {
				showSuccessToast({
					message: t('multi_factor_authentication_enabled_successfully')
				});
			});
			// Update user data without page refresh
			await mutate(CURRENT_USER_APIS.ME);
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const handleEnable = async (): Promise<void> => {
		try {
			const data = await enableMultiFactorAuthentication();
			if (data) {
				startTransition(() => {
					setQrCode(data.qr_code);
					setIsDisable(false);
					openMfaModal();
				});
			}
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const handleDisable = (): void => {
		setQrCode(undefined);
		setIsDisable(true);
		openMfaModal();
	};

	const handleVerify = async ({code}: {code: string}): Promise<void> => {
		if (isDisableAction) {
			await disableMultiFactorAuthentication({code});
		} else {
			// Get recaptcha token for verify only
			const token = await executeRecaptcha();
			await verifyMultiFactorAuthentication({code, token});
		}
	};

	return {
		loading: isPending,
		error,
		isMfaEnabled,
		handleEnable,
		handleDisable,
		handleVerify,
		mfaModalOpened,
		closeMfaModal,
		qrCode,
		isDisableAction
	};
};
