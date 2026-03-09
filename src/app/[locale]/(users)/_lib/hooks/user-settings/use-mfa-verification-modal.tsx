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
	const [isPendingEnable, startTransitionEnable] = useTransition();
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

	const verifyMultiFactorAuthentication = async ({
		code,
		token,
		close
	}: {
		code: string;
		token: string;
		close: () => void;
	}): Promise<void> => {
		if (!userFullData?._id) return;

		startTransition(async () => {
			resetErrors();
			try {
				await kbFetch<IEnableMultiFactorAuthenticationResponse>(
					USER_SETTINGS_APIS.VERIFY_MULTI_FACTOR_AUTHENTICATION,
					{
						method: 'PUT',
						payload: {id: userFullData!._id, code: code?.trim() || '', token}
					}
				);
				showSuccessToast({
					message: t('multi_factor_authentication_enabled_successfully')
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [CURRENT_USER_APIS.ME]
				});
				close();
			} catch (err) {
				setErrors(err as Errors);
			}
		});
	};

	const handleVerify = async ({code, close}: {code: string; close: () => void}): Promise<void> => {
		startTransition(async () => {
			resetErrors();
			if (isMfaEnabled) {
				if (!userFullData?._id) return;
				try {
					await kbFetch<IEnableMultiFactorAuthenticationResponse>(
						USER_SETTINGS_APIS.DISABLE_MULTI_FACTOR_AUTHENTICATION,
						{
							method: 'PUT',
							payload: {id: userFullData!._id, code}
						}
					);
					showSuccessToast({
						message: t('multi_factor_authentication_disabled_successfully')
					});
					await revalidateByBaseApiKeys({
						keysToRevalidate: [CURRENT_USER_APIS.ME]
					});
					close();
				} catch (err) {
					setErrors(err as Errors);
				}
			} else {
				const token = await executeRecaptcha();
				await verifyMultiFactorAuthentication({code, token, close});
			}
		});
	};

	const handleEnable = async (): Promise<void> => {
		startTransitionEnable(async () => {
			resetErrors();
			try {
				const data = await kbFetch<IEnableMultiFactorAuthenticationResponse>(
					USER_SETTINGS_APIS.ENABLE_MULTI_FACTOR_AUTHENTICATION,
					{
						method: 'PUT',
						payload: {user: userFullData}
					}
				);
				if (data) {
					setQrCode(data?.qr_code);
					openMfaModal();
				}
				await revalidateByBaseApiKeys({
					keysToRevalidate: [CURRENT_USER_APIS.ME]
				});
			} catch (err) {
				setErrors(err as Errors);
			}
		});
	};

	const handleDisable = (): void => {
		setQrCode(undefined);
		openMfaModal();
	};

	return {
		handleEnable,
		handleDisable,
		isPending,
		isPendingEnable,
		isMfaEnabled,
		isMFAModalOpened,
		qrCode,
		handleClose,
		handleVerify
	};
};
