import {ReactNode} from 'react';
import {Grid, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getStartFromSchema} from '@settings/_lib/utils/reminder-schema';

const SubscriptionExpiryReminder = (): ReactNode => {
	const t = useTranslations('subscription_expiry');
	const reminderSchema = getStartFromSchema({t});

	return (
		<Stack gap="md" w={{lg: '60%'}}>
			<Text fw="bold">{t('set_reminder')}</Text>
			<Text>{t('will_start_before')}</Text>
			<Grid gutter="md">
				{reminderSchema.map((schema) => (
					<Grid.Col span={{base: 12, md: 6}} key={schema.name}>
						<KbInputsRenderer inputSchema={schema} />
					</Grid.Col>
				))}
			</Grid>
		</Stack>
	);
};

export default SubscriptionExpiryReminder;
