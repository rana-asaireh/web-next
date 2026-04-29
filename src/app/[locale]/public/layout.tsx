'use client';

import React from 'react';
import {AppShell, Box, Container} from '@mantine/core';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbTestingModeBanner from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';

const PublicWithHeaderLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<KbTestingModeBanner />
			<Container fluid>
				<KbMainHeader />
			</Container>
			<AppShell.Main bg="body" p="lg">
				<Container size="xl">{children}</Container>
			</AppShell.Main>
			<Box p="lg">
				<KbMainFooter />
			</Box>
		</AppShell>
	);
};

export default PublicWithHeaderLayout;
