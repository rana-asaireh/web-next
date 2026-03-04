'use client';

import {AppShell, Container} from '@mantine/core';
import React from 'react';
import {useScreen} from '@bloovo/web-core/hooks';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';
import KbTestingModeBanner from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner';

const AuthLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell>
			<KbTestingModeBanner />
			<Container size={isSmallScreen ? 'sm' : 'lg'}>
				<KbMainHeader />
				<AppShell.Main>{children}</AppShell.Main>
				<KbMainFooter />
			</Container>
		</AppShell>
	);
};

export default AuthLayout;
