import React from 'react';
import {Divider, Paper, Stack, Text} from '@mantine/core';
import {getTranslations} from 'next-intl/server';
import {TechnicalSupportChangeEmailForm} from '@system-admin/_lib/components/technical-support/technical-support-change-email-form';
import {TechnicalSupportDeleteRecordsForm} from '@system-admin/_lib/components/technical-support/technical-support-delete-records-form';

export default async function TechnicalSupportPage(): Promise<React.ReactElement> {
	const t = await getTranslations('technical_support');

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
}
