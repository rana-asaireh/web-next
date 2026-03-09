'use client';

import React from 'react';
import {Box, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useMfaVerificationModal} from '@users/_lib/hooks/user-settings/use-mfa-verification-modal';
import MfaVerificationModal from '@users/_lib/components/user-settings/mfa-verification-modal';

const ChangeSecuritySettings = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const {userFullData} = useCurrentUserContext();
	const {
		isPendingEnable,
		isMfaEnabled,
		handleEnable,
		handleDisable,
		isMFAModalOpened,
		qrCode,
		handleClose,
		handleVerify
	} = useMfaVerificationModal({t, userFullData});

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
							loading: isPendingEnable,
							disabled: isPendingEnable
						}}
						onClick={isMfaEnabled ? handleDisable : handleEnable}
					/>
				</Box>
			</Stack>
			<MfaVerificationModal
				opened={isMFAModalOpened}
				close={handleClose}
				qrCode={qrCode}
				onVerify={handleVerify}
			/>
		</>
	);
};

export default ChangeSecuritySettings;
