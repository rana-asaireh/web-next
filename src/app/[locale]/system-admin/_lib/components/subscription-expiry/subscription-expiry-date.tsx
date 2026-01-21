'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {getSubscriptionExpiryDateSchema} from '../../utils/subscription-expiry-schema';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

const SubscriptionExpiryDate = (): ReactNode => {
	const t = useTranslations('subscription_expiry');
	const subscriptionExpiryDateSchema = getSubscriptionExpiryDateSchema({
		t
	});

	return (
		<Grid gutter="md">
			{subscriptionExpiryDateSchema?.map((schema) => (
				<Grid.Col span={{base: 12, md: 4}} key={schema.name}>
					<KbInputsRenderer inputSchema={schema} />
				</Grid.Col>
			))}
		</Grid>
	);
};

export default SubscriptionExpiryDate;
