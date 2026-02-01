'use client';

import React, {useState} from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useChangeSecuritySettings} from '@users/_lib/hooks/account-settings/use-change-security-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import useRecaptcha from '@core-adapter/_lib/hooks/use-recaptcha';
import {RecaptchaActionEnum} from '@core-adapter/_lib/constant/recaptcha.enum';
import MfaVerificationModal from '@users/_lib/components/account-settings/mfa-verification-modal';

const ChangeSecuritySettings = (): React.ReactElement => {
	const t = useTranslations('account_settings');
	const {userFullData} = useCurrentUserContext();
	const {
		enableMultiFactorAuthentication,
		disableMultiFactorAuthentication,
		verifyMultiFactorAuthentication,
		loading
	} = useChangeSecuritySettings({t});
	const {executeRecaptcha} = useRecaptcha({
		action: RecaptchaActionEnum.VERIFY_TOKEN
	});
	const [mfaModalOpened, setMfaModalOpened] = useState(false);
	const [qrCode, setQrCode] = useState<string | undefined>(undefined);
	const [isDisableAction, setIsDisableAction] = useState(false);
	const isMfaEnabled = userFullData?.multi_factor_authentication_enabled || false;
	const handleEnable = async (): Promise<void> => {
		try {
			const data = await enableMultiFactorAuthentication();
			// The API returns QR code data - check multiple possible keys
			const responseData = data as Record<string, unknown> & {
				qr_code?: string;
				qrCode?: string;
				qr_code_url?: string;
				data?: {
					qr_code?: string;
					qrCode?: string;
					qr_code_url?: string;
				};
			};
			const qr =
				responseData?.qr_code ||
				responseData?.data?.qr_code ||
				responseData?.qrCode ||
				responseData?.data?.qrCode ||
				responseData?.qr_code_url ||
				responseData?.data?.qr_code_url;
			setQrCode(qr);
			setIsDisableAction(false);
			setMfaModalOpened(true);
		} catch (_error) {
			// Error handled by hook
		}
	};
	const handleDisable = (): void => {
		setQrCode(undefined);
		setIsDisableAction(true);
		setMfaModalOpened(true);
	};
	const handleVerify = async ({code}: {code: string}): Promise<void> => {
		if (isDisableAction) {
			await disableMultiFactorAuthentication({code});
		} else {
			// Get recaptcha token for verification
			const token = await executeRecaptcha();
			await verifyMultiFactorAuthentication({code, token});
		}
	};

	return (
		<>
			<Stack gap="md">
				<Title order={2} fz="sm" my="xs">
					{t('multi_factor_settings')}
				</Title>
				{!isMfaEnabled ? (
					<Box>
						<KbButton
							schema={{
								label: t('multi_factor_authentication_enable_button_label'),
								type: 'button',
								size: 'lg',
								fullWidth: false,
								loading,
								disabled: loading
							}}
							onClick={handleEnable}
						/>
					</Box>
				) : (
					<Box>
						<KbButton
							schema={{
								label: t('multi_factor_authentication_disable_button_label'),
								type: 'button',
								size: 'lg',
								fullWidth: false,
								loading,
								disabled: loading
							}}
							onClick={handleDisable}
						/>
					</Box>
				)}
			</Stack>
			<MfaVerificationModal
				opened={mfaModalOpened}
				setOpened={setMfaModalOpened}
				qrCode={qrCode}
				onVerify={handleVerify}
				loading={loading}
				isDisable={isDisableAction}
			/>
		</>
	);
};

export default ChangeSecuritySettings;
