'use client';

import {AppShell, Container} from '@mantine/core';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import React from 'react';
import classes from '@auth/_lib/styles/auth-layout.module.css';
import PublicLayoutHeader from '@public-module/_lib/components/public-layout/public-layout-header';
import {useScreen} from '@bloovo/web-core/hooks';

const AuthLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell>
			<Container size={isSmallScreen ? 'sm' : 'lg'}>
				<PublicLayoutHeader />
				<AppShell.Main className={classes.authLayoutMain}>
					{children}
				</AppShell.Main>
				<AuthFooter />
			</Container>
		</AppShell>
	);
};

export default AuthLayout;
