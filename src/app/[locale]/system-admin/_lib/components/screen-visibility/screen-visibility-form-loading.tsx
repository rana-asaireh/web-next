'use client';

import React, {ReactNode} from 'react';
import {Stack, Skeleton, Group, Text} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {useTranslations} from 'next-intl';

export const ScreenVisibilityFormLoading = (): ReactNode => {
	const t = useTranslations('screen_visibility');
	const renderSwitchRow = (key: number) => (
		<Group key={key} gap="sm" align="center">
			{/* Switch skeleton */}
			<Skeleton height={22} width={42} radius="xl" />

			{/* Label skeleton */}
			<Skeleton height={14} width={180} radius="xl" />
		</Group>
	);

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('screen_visibility')}
			</Text>
			<KbListPrimaryCard>
				<Stack gap="md">
					{/* Switch list */}
					<Stack gap="sm" mt="sm">
						{Array.from({length: 14}).map((_, index) => renderSwitchRow(index))}
					</Stack>

					{/* Submit button */}
					<Skeleton height={36} width={90} radius="md" mt="md" />
				</Stack>
			</KbListPrimaryCard>
		</Stack>
	);
};
