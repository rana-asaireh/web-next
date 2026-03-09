'use client';

import {useState, useTransition} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {USER_SETTINGS_APIS, CURRENT_USER_APIS} from '@users/_lib/constants/apis';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import {
	IEnableMultiFactorAuthenticationResponse,
	IUseMfaVerificationModalParams,
	IUseMfaVerificationModalReturn
} from '@users/_lib/models/user-settings.interface';

export const useMfaVerificationModal = ({
	t,
	userFullData
}: IUseMfaVerificationModalParams): IUseMfaVerificationModalReturn => {
	const [isPending, startTransition] = useTransition();
	const {setErrors, resetErrors} = useError();
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.VERIFY_TOKEN
	});
	const [isMFAModalOpened, {open: openMfaModal, close: closeMfaModal}] = useDisclosure(false);
	const [qrCode, setQrCode] = useState<string | undefined>(undefined);
	const isMfaEnabled = !!userFullData?.multi_factor_authentication_enabled;

	const handleClose = (): void => {
		resetErrors();
		closeMfaModal();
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
	}): Promise<IEnableMultiFactorAuthenticationResponse | boolean | undefined> => {
		try {
			const apiMap = {
				enable: USER_SETTINGS_APIS.ENABLE_MULTI_FACTOR_AUTHENTICATION,
				disable: USER_SETTINGS_APIS.DISABLE_MULTI_FACTOR_AUTHENTICATION,
				verify: USER_SETTINGS_APIS.VERIFY_MULTI_FACTOR_AUTHENTICATION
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

			return true;
		} catch (err) {
			setErrors(err as Errors);

			return false;
		}
	};

	const verifyMultiFactorAuthentication = async ({code, token}: {code: string; token: string}): Promise<boolean> => {
		if (!userFullData?._id) return false;
		resetErrors();
		const result = await handleMultiFactorAuthentication({actionType: 'verify', code, token});

		return typeof result === 'boolean' ? result : false;
	};

	const handleVerify = async ({code}: {code: string}): Promise<boolean> => {
		resetErrors();
		if (isMfaEnabled) {
			if (!userFullData?._id) return false;
			const result = await handleMultiFactorAuthentication({actionType: 'disable', code});

			return typeof result === 'boolean' ? result : false;
		}
		const token = await executeRecaptcha();

		return await verifyMultiFactorAuthentication({code, token});
	};

	const handleEnable = async (): Promise<void> => {
		resetErrors();
		try {
			const data = await handleMultiFactorAuthentication({actionType: 'enable'});
			if (data && typeof data === 'object' && 'qr_code' in data) {
				startTransition(() => {
					setQrCode(data.qr_code);
					openMfaModal();
				});
			}
		} catch (err) {
			setErrors(err as Errors);
		}
	};

	const handleDisable = (): void => {
		startTransition(() => {
			setQrCode(undefined);
			openMfaModal();
		});
	};

	return {
		handleEnable,
		handleDisable,
		isPending,
		isMfaEnabled,
		isMFAModalOpened,
		qrCode,
		handleClose,
		handleVerify
	};
};
