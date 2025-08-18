'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import KbMainHeader from '@core-adapter/_lib/components/kb-main-header/kb-main-header';

const PublicWithHeaderLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<KbMainHeader />
			<AppShell.Main bg="body" p="lg">
				<Container size="xl">{children}</Container>
			</AppShell.Main>
		</AppShell>
	);
};

export default PublicWithHeaderLayout;
