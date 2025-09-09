'use client';

import {AppShell, Container} from '@mantine/core';
import React from 'react';
import classes from '@auth/_lib/styles/auth-layout.module.css';
import {useScreen} from '@bloovo/web-core/hooks';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';
import KbTestingModeBannerWrapper from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner-wrapper';

const AuthLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell>
			<KbTestingModeBannerWrapper>
				<Container size={isSmallScreen ? 'sm' : 'lg'}>
					<KbMainHeader />
					<AppShell.Main className={classes.authLayoutMain}>
						{children}
					</AppShell.Main>
					<KbMainFooter />
				</Container>
			</KbTestingModeBannerWrapper>
		</AppShell>
	);
};

export default AuthLayout;
