'use client';

import React from 'react';
import {AppShell} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

const PublicLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<AppShell.Main bg={LAYOUT_COLORS.BODY_BG} p={0}>
				{children}
			</AppShell.Main>
		</AppShell>
	);
};

export default PublicLayout;
