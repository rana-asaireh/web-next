'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {Grid, Text, Stack} from '@mantine/core';
import {InputSchema, KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const SubscriptionExpiryNotificationSettings = ({
	subscriptionExpiryRolesSchema
}: {
	subscriptionExpiryRolesSchema: InputSchema;
}): ReactNode => {
	const t = useTranslations('subscription_expiry');

	return (
		<Grid gutter="md">
			<Grid.Col span={{base: 12, sm: 6, lg: 4}}>
				<Stack justify="space-between">
					<Text fw="bold"> {t('subscription_expiry_date')}</Text>
					<KbInputsRenderer
						inputSchema={{
							inputType: INPUT_TYPE.SWITCH,
							label: t('enable_expired_system'),
							name: 'enable_expired_system',
							size: 'sm'
						}}
					/>
				</Stack>
			</Grid.Col>
			<Grid.Col span={{base: 12, sm: 6, lg: 4}}>
				<Stack h="100%" justify="space-between">
					<Text fw="bold"> {t('display_the_notification')}</Text>
					<KbInputsRenderer
						inputSchema={{
							inputType: INPUT_TYPE.SWITCH,
							label: t('enable_display_notification'),
							name: 'notification_enabled',
							size: 'sm'
						}}
					/>
				</Stack>
			</Grid.Col>
			<Grid.Col span={{base: 12, sm: 6, lg: 4}}>
				<KbInputsRenderer inputSchema={subscriptionExpiryRolesSchema} />
			</Grid.Col>
		</Grid>
	);
};

export default SubscriptionExpiryNotificationSettings;
