'use client';

import {AppShell} from '@mantine/core';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import React from 'react';
import classes from '@auth/_lib/styles/auth-layout.module.css';
import PublicLayoutHeader from '@public-module/_lib/components/public-layout/public-layout-header';

const AuthLayout: React.FC<{
	children: React.ReactNode;
}> = ({children}) => {
	return (
		<AppShell>
			<PublicLayoutHeader />
			<AppShell.Main className={classes.authLayoutMain}>
				{children}
			</AppShell.Main>
			<AuthFooter />
		</AppShell>
	);
};

export default AuthLayout;
