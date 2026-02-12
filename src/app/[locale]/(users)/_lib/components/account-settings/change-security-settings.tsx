'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useChangeSecuritySettingsHandlers} from '@users/_lib/hooks/account-settings/use-change-security-settings';
import MfaVerificationModal from '@users/_lib/components/account-settings/mfa-verification-modal';

const ChangeSecuritySettings = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const {
		loading,
		isMfaEnabled,
		handleEnable,
		handleDisable,
		handleVerify,
		mfaModalOpened,
		closeMfaModal,
		qrCode,
		isDisableAction
	} = useChangeSecuritySettingsHandlers({t});

	return (
		<>
			<Stack>
				<Title order={2} fz="sm" my="xs">
					{t('multi_factor_settings')}
				</Title>
				<Box>
					<KbButton
						schema={{
							label: isMfaEnabled
								? t('multi_factor_authentication_disable_button_label')
								: t('multi_factor_authentication_enable_button_label'),
							size: 'lg',
							fullWidth: false,
							loading: false,
							disabled: loading && !mfaModalOpened
						}}
						onClick={isMfaEnabled ? handleDisable : handleEnable}
					/>
				</Box>
			</Stack>
			<MfaVerificationModal
				opened={mfaModalOpened}
				close={closeMfaModal}
				qrCode={qrCode}
				onVerify={handleVerify}
				isDisable={isDisableAction}
			/>
		</>
	);
};

export default ChangeSecuritySettings;
