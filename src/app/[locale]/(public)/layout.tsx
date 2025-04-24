'use client';

import {AppShell, Container} from '@mantine/core';
import React from 'react';

import PublicLayoutHeader from '@public-module/_lib/components/public-layout/public-layout-header';

const PublicLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<PublicLayoutHeader />
			<AppShell.Main bg="body" p="lg">
				<Container size="xl">{children}</Container>
			</AppShell.Main>
		</AppShell>
	);
};

export default PublicLayout;
