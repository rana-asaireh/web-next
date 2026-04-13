import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import React from 'react';
import {Stack} from '@mantine/core';
import BrandingAndThemeSettingsTabs from '@settings/_lib/components/branding-theme-settings/branding-theme-settings-tabs';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	return (
		<KbListPrimaryCard>
			<Stack gap="sm">
				<BrandingAndThemeSettingsTabs />
				{children}
			</Stack>
		</KbListPrimaryCard>
	);
};

export default RootLayout;
