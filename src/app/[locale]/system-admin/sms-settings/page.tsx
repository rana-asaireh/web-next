'use client';

import {ReactNode} from 'react';
import {Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {SmsSettingsForm} from '@system-admin/_lib/components/sms-settings/sms-settings-form';
import {useSmsSettingsPrepareFormData} from '@system-admin/_lib/hooks/sms-settings/use-sms-settings-prepare-form-data';

const SmsSettingsPage = (): ReactNode => {
	const {inputSchema, defaultValues, providers, isLoading} = useSmsSettingsPrepareFormData();
	const t = useTranslations('sms_settings');

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('sms_settings')}
			</Text>
			{isLoading ? null : (
				<SmsSettingsForm inputSchema={inputSchema} defaultValues={defaultValues} providers={providers} />
			)}
		</Stack>
	);
};

export default SmsSettingsPage;
