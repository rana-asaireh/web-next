'use client';

import {AppShell, Container, Flex} from '@mantine/core';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import {useScreen} from '@bloovo/web-core/hooks';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';
import KbTestingModeBanner from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner';

const ErrorsLayout = ({children}: {children: React.ReactNode}): React.ReactNode => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell bg={LAYOUT_COLORS.BODY_BG} header={{height: 85}}>
			<KbTestingModeBanner />
			<Container size={isSmallScreen ? 'sm' : 'lg'} data-kb-filled-layout="true">
				<KbMainHeader />
				<AppShell.Main bg="body">
					<Flex direction="column">{children}</Flex>
				</AppShell.Main>
				<KbMainFooter />
			</Container>
		</AppShell>
	);
};

export default ErrorsLayout;
