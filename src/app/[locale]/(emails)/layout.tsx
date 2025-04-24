'use client';

import {AppShell} from '@mantine/core';
import PublicLayoutHeader from '@public-module/_lib/components/public-layout/public-layout-header';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import {ReactNode} from 'react';

const AuthLayout = ({
	children
}: Readonly<{
	children: React.ReactNode;
}>): ReactNode => {
	return (
		<AppShell padding={{xs: 'xs', md: '0'}}>
			<PublicLayoutHeader />
			<AppShell.Main mt={{xs: 'xl', md: '0'}} px={{xs: '0', md: 'xl'}}>
				{children}
			</AppShell.Main>
			<AuthFooter />
		</AppShell>
	);
};

export default AuthLayout;
