'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbTestingModeBannerWrapper from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner-wrapper';

const PublicWithHeaderLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<KbTestingModeBannerWrapper>
				<Container fluid>
					<KbMainHeader />
				</Container>
				<AppShell.Main bg="body" p="lg">
					<Container size="xl">{children}</Container>
				</AppShell.Main>
			</KbTestingModeBannerWrapper>
		</AppShell>
	);
};

export default PublicWithHeaderLayout;
