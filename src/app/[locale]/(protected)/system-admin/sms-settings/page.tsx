'use client';

import {ReactNode} from 'react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {SmsSettingsForm} from '@locale/(protected)/system-admin/_lib/components/sms-settings/sms-settings-form';
import {useSmsSettingsPrepareFormData} from '@locale/(protected)/system-admin/_lib/hooks/sms-settings/use-sms-settings-prepare-form-data';

const SmsSettingsPage = (): ReactNode => {
	const {inputSchema, defaultValues, providers, isLoading} = useSmsSettingsPrepareFormData();
	const t = useTranslations('sms_settings');

	return (
		<Stack>
			<KbBackWithTitle title={t('sms_settings')} />
			{isLoading ? null : (
				<SmsSettingsForm inputSchema={inputSchema} defaultValues={defaultValues} providers={providers} />
			)}
		</Stack>
	);
};

export default SmsSettingsPage;
