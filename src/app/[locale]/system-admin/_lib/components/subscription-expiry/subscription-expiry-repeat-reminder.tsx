'use client';

import {ReactNode} from 'react';
import {Grid, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getRepeatSchema} from '@settings/_lib/utils/reminder-schema';

const SubscriptionExpiryRepeatReminder = (): ReactNode => {
	const t = useTranslations('subscription_expiry');
	const repeatReminderSchema = getRepeatSchema({t});

	return (
		<Stack gap="md" w={{lg: '60%'}}>
			<Text>{t('will_repeat_every')}</Text>
			<Grid gutter="md">
				{repeatReminderSchema.map((schema) => (
					<Grid.Col span={{base: 12, md: 6}} key={schema.name}>
						<KbInputsRenderer inputSchema={schema} />
					</Grid.Col>
				))}
			</Grid>
		</Stack>
	);
};

export default SubscriptionExpiryRepeatReminder;
