'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {getSubscriptionExpiryAccountManagerSchema} from '../../utils/subscription-expiry-schema';
import {Grid, Stack, Text} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const SubscriptionExpiryAccountManager = (): ReactNode => {
	const t = useTranslations('subscription_expiry');
	const subscriptionExpiryAccountManagerSchema = getSubscriptionExpiryAccountManagerSchema({
		t
	});

	return (
		<Stack gap="md">
			<Text fw="bold"> {t('account_manager')}</Text>
			<Grid gutter="md">
				{subscriptionExpiryAccountManagerSchema?.map((schema) => (
					<Grid.Col span={{base: 12, md: 6, lg: 4}} key={schema.name}>
						<KbInputsRenderer inputSchema={schema} />
					</Grid.Col>
				))}
			</Grid>
		</Stack>
	);
};

export default SubscriptionExpiryAccountManager;
