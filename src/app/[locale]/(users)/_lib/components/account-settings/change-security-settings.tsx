'use client';

import React from 'react';
import {Box, Stack, Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useMfaVerificationModal} from '@users/_lib/hooks/account-settings/use-mfa-verification-modal';
import MfaVerificationModal from '@users/_lib/components/account-settings/mfa-verification-modal';

const ChangeSecuritySettings = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const {userFullData} = useCurrentUserContext();
	const {loading, error, isMfaEnabled, handleEnable, handleDisable, opened, qrCode, handleClose, handleVerify} =
		useMfaVerificationModal({t, userFullData});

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
							disabled: loading
						}}
						onClick={isMfaEnabled ? handleDisable : handleEnable}
					/>
				</Box>
				{error?.message && (
					<KbBlockquoteMessage>
						<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
					</KbBlockquoteMessage>
				)}
			</Stack>
			<MfaVerificationModal opened={opened} close={handleClose} qrCode={qrCode} onVerify={handleVerify} />
		</>
	);
};

export default ChangeSecuritySettings;
