'use client';

import React from 'react';
import {Box, Stack, Title, Text} from '@mantine/core';
import {useTranslations, useLocale} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {useIntegrationSettings} from '@users/_lib/hooks/account-settings/use-integration-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {formatDateTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';

export const IntegrationSettings = (): React.ReactElement => {
	const t = useTranslations('user_settings');
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();
	const {loading, redirectToMicrosoftLogin, revokeMicrosoftAuth} = useIntegrationSettings();
	const microsoftAuth = userFullData?.microsoft_authentication;

	return (
		<Stack>
			<Box>
				<Title order={2} fz="sm" my="xs">
					{t('microsoft_authentication')}
				</Title>
				{microsoftAuth?.at && (
					<Text size="xs" c="dimmed">
						{t('authenticated_at', {
							date: formatDateTime({
								locale: locale.toUpperCase() as LanguagesAbbreviations,
								date: new Date(microsoftAuth.at)
							})
						})}
					</Text>
				)}
			</Box>
			<Box>
				<KbButton
					schema={{
						label: microsoftAuth?.at ? t('logout') : t('login'),
						type: 'button',
						size: 'lg',
						fullWidth: false,
						loading,
						disabled: loading
					}}
					onClick={microsoftAuth?.at ? revokeMicrosoftAuth : redirectToMicrosoftLogin}
				/>
			</Box>
		</Stack>
	);
};

export default IntegrationSettings;
