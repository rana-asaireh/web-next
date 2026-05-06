import React from 'react';
import {Divider, Paper, Stack, Text} from '@mantine/core';
import {TechnicalSupportChangeEmailForm} from '@locale/(protected)/system-admin/_lib/components/technical-support/technical-support-change-email-form';
import {TechnicalSupportDeleteRecordsForm} from '@locale/(protected)/system-admin/_lib/components/technical-support/technical-support-delete-records-form';
import {useTranslations} from 'next-intl';

const TechnicalSupportPage: React.FC = () => {
	const t = useTranslations('technical_support');

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('technical_support_settings')}
			</Text>
			<Paper>
				<TechnicalSupportChangeEmailForm />
				<Divider />
				<TechnicalSupportDeleteRecordsForm />
			</Paper>
		</Stack>
	);
};

export default TechnicalSupportPage;
