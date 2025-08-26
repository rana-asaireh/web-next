'use client';

import {AppShell} from '@mantine/core';
import KbMainHeader from '@core-adapter/_lib/components/kb-main-header/kb-main-header';

import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import {ReactNode} from 'react';

const AuthLayout = ({
	children
}: Readonly<{
	children: React.ReactNode;
}>): ReactNode => {
	return (
		<AppShell padding={{xs: 'xs', md: '0'}}>
			<KbMainHeader />
			<AppShell.Main mt={{xs: 'xl', md: '0'}} px={{xs: '0', md: 'xl'}}>
				{children}
			</AppShell.Main>
			<AuthFooter />
		</AppShell>
	);
};

export default AuthLayout;
