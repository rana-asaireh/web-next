'use client';

import {useState, useTransition} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ACCOUNT_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import {
	IEnableMultiFactorAuthenticationResponse,
	IUseMfaVerificationModalParams,
	IUseMfaVerificationModalReturn
} from '@users/_lib/models/account-settings.interface';

export const useMfaVerificationModal = ({
	t,
	userFullData
}: IUseMfaVerificationModalParams): IUseMfaVerificationModalReturn => {
	const [isPending, startTransition] = useTransition();
	const {error, setErrors, resetErrors} = useError();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.VERIFY_TOKEN
	});
	const [opened, {open, close}] = useDisclosure(false);
	const [qrCode, setQrCode] = useState<string | undefined>(undefined);
	const isMfaEnabled = !!userFullData?.multi_factor_authentication_enabled;

	const handleClose = (): void => {
		close();
		setQrCode(undefined);
	};

	const handleMultiFactorAuthentication = async ({
		actionType,
		code,
		token
	}: {
		actionType: 'enable' | 'disable' | 'verify';
		code?: string;
		token?: string;
	}): Promise<IEnableMultiFactorAuthenticationResponse | undefined> => {
		try {
			startTransition(() => {
				// Mark transition start for isPending
			});

			const apiMap = {
				enable: ACCOUNT_SETTINGS_APIS.ENABLE_MULTI_FACTOR_AUTHENTICATION,
				disable: ACCOUNT_SETTINGS_APIS.DISABLE_MULTI_FACTOR_AUTHENTICATION,
				verify: ACCOUNT_SETTINGS_APIS.VERIFY_MULTI_FACTOR_AUTHENTICATION
			};

			const payloadMap = {
				enable: {user: userFullData},
				disable: {id: userFullData!._id, code: code!},
				verify: {id: userFullData!._id, code: code?.trim() || '', token: token!}
			};

			const successMessageMap = {
				enable: '',
				disable: t('multi_factor_authentication_disabled_successfully'),
				verify: t('multi_factor_authentication_enabled_successfully')
			};

			if (actionType === 'enable') {
				const data = await kbFetch<IEnableMultiFactorAuthenticationResponse>(apiMap[actionType], {
					method: 'PUT',
					payload: payloadMap[actionType]
				});

				return data;
			}

			await kbFetch(apiMap[actionType], {
				method: 'PUT',
				payload: payloadMap[actionType]
			});

			startTransition(() => {
				showSuccessToast({
					message: successMessageMap[actionType]
				});
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [CURRENT_USER_APIS.ME]
			});
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const enableMultiFactorAuthentication = async (): Promise<IEnableMultiFactorAuthenticationResponse | undefined> => {
		resetErrors();
		try {
			return await handleMultiFactorAuthentication({actionType: 'enable'});
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const disableMultiFactorAuthentication = async ({code}: {code: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			await handleMultiFactorAuthentication({actionType: 'disable', code});
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const verifyMultiFactorAuthentication = async ({code, token}: {code: string; token: string}): Promise<void> => {
		if (!userFullData?._id) return;
		resetErrors();
		try {
			await handleMultiFactorAuthentication({actionType: 'verify', code, token});
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const handleVerify = async ({code}: {code: string}): Promise<void> => {
		if (isMfaEnabled) {
			await disableMultiFactorAuthentication({code});
		} else {
			// Get recaptcha token for verify only
			const token = await executeRecaptcha();
			await verifyMultiFactorAuthentication({code, token});
		}
	};

	const handleEnable = async (): Promise<void> => {
		try {
			startTransition(() => {
				// Transition started for loading state
			});

			const data = await enableMultiFactorAuthentication();
			if (data) {
				setQrCode(data.qr_code);
				open();
			}
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const handleDisable = (): void => {
		setQrCode(undefined);
		open();
	};

	return {
		handleEnable,
		handleDisable,
		loading: isPending,
		error,
		isMfaEnabled,
		opened,
		qrCode,
		handleClose,
		handleVerify
	};
};
