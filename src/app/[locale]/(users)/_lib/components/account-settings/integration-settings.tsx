'use client';

import React from 'react';
import {Box, Stack, Title, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useIntegrationSettings} from '@users/_lib/hooks/account-settings/use-integration-settings';
import {formatDateTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

export const IntegrationSettings = (): React.ReactElement => {
	const t = useTranslations('account_settings');
	const locale = useLocale();
	const {loading, redirectToMicrosoftLogin, revokeMicrosoftAuth, user, websiteSettings} = useIntegrationSettings();
	const isMicrosoftEnabled = websiteSettings?.microsoft_settings?.enabled;
	const microsoftAuth = user?.microsoft_authentication;

	if (!isMicrosoftEnabled) {
		return <></>;
	}

	return (
		<Stack gap="md">
			<Box>
				<Title order={2} fz="sm" my="xs">
					{t('microsoft_authentication')}
				</Title>
				{microsoftAuth?.at && (
					<Text size="xs" c="dimmed">
						{t('authenticated_at')}{' '}
						{formatDateTime({
							locale: locale.toUpperCase() as LanguagesAbbreviations,
							date: new Date(microsoftAuth.at)
						})}
					</Text>
				)}
			</Box>
			{!microsoftAuth?.at ? (
				<Box>
					<KbButton
						schema={{
							label: t('login'),
							type: 'button',
							size: 'lg',
							fullWidth: false,
							loading,
							disabled: loading
						}}
						onClick={redirectToMicrosoftLogin}
					/>
				</Box>
			) : (
				<Box>
					<KbButton
						schema={{
							label: t('logout'),
							type: 'button',
							size: 'lg',
							fullWidth: false,
							loading,
							disabled: loading
						}}
						onClick={revokeMicrosoftAuth}
					/>
				</Box>
			)}
		</Stack>
	);
};

export default IntegrationSettings;
