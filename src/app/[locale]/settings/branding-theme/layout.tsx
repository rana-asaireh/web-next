'use client';

import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import React from 'react';
import {Stack} from '@mantine/core';
import ThemeSettingsTabs from '../_lib/components/branding-theme-settings/theme-settings-tabs';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return (
		<KbListPrimaryCard schema={{shadow: 'none', bd: 'none'}}>
			<Stack gap="md">
				<ThemeSettingsTabs />
				{children}
			</Stack>
		</KbListPrimaryCard>
	);
};

export default RootLayout;
