'use client';

import React from 'react';
import {Stack} from '@mantine/core';
import {KbListSecondaryCardLoading} from '@bloovo/web-core/ui';

/**
 * Loading skeleton for agency applications list
 * Uses KbListSecondaryCardLoading from web-core
 */
const AgencyApplicationsListLoading = (): React.ReactNode => {
	return (
		<Stack gap="sm">
			<KbListSecondaryCardLoading numberOfCards={10} span={{sm: 12, lg: 12}} numberOfActions={1} />
		</Stack>
	);
};

export default AgencyApplicationsListLoading;
