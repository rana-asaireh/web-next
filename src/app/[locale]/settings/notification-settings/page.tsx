import {Card, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import NotificationSettingsForm from '@notifications/_lib/notification-settings-form/notification-settings-form';

const NotificationSettings = (): React.ReactNode => {
	const t = useTranslations('notificationSettings');

	return (
		<>
			<Title order={6} pb="md">
				{t('notification_settings')}
			</Title>
			<Card p="lg">
				<NotificationSettingsForm />
			</Card>
		</>
	);
};

export default NotificationSettings;
