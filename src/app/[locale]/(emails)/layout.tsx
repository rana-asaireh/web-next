'use client';

import {AppShell} from '@mantine/core';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';

import {ReactNode} from 'react';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';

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
			<KbMainFooter />
		</AppShell>
	);
};

export default AuthLayout;
