'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbSystemBannerWrapper from '@theme/_lib/components/kb-main-layout/kb-system-banner-wrapper';

const PublicWithHeaderLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<KbSystemBannerWrapper>
				<Container fluid>
					<KbMainHeader />
				</Container>
				<AppShell.Main bg="body" p="lg">
					<Container size="xl">{children}</Container>
				</AppShell.Main>
			</KbSystemBannerWrapper>
		</AppShell>
	);
};

export default PublicWithHeaderLayout;
