'use client';

import {ReactNode} from 'react';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import SmsSettingsForm from '@system-admin/_lib/components/sms-settings/sms-settings';
import {useSmsSettingsPrepareFormData} from '@system-admin/_lib/hooks/sms-settings/use-sms-settings-prepare-form-data';

const SmsSettingsPage = (): ReactNode => {
	const {inputSchema, defaultValues, isLoading} = useSmsSettingsPrepareFormData();
	const t = useTranslations('sms_settings');

	return isLoading ? (
		<Text size="lg" fw={500}>
			{t('sms_settings')}
		</Text>
	) : (
		<SmsSettingsForm inputSchema={inputSchema} defaultValues={defaultValues} />
	);
};

export default SmsSettingsPage;
