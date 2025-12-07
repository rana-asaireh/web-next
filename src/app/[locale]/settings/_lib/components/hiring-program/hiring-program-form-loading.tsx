'use client';

import React from 'react';
import {Stack, Skeleton} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

/**
 * Loading skeleton for hiring program form
 * SRP: Only handles loading UI
 */
const HiringProgramFormLoading = (): React.ReactElement => {
	return (
		<KbListPrimaryCard>
			<Stack gap="md">
				<Skeleton height={50} />
				<Skeleton height={50} />
				<Skeleton height={50} />
				<Skeleton height={100} />
				<Skeleton height={100} />
				<Skeleton height={60} />
			</Stack>
		</KbListPrimaryCard>
	);
};

export default HiringProgramFormLoading;
