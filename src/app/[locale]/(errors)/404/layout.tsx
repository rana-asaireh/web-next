'use client';

import {AppShell, AppShellMain, Container, Flex} from '@mantine/core';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import KbMainHeader from '@core-adapter/_lib/components/kb-main-header/kb-main-header';

import {useScreen} from '@bloovo/web-core/hooks';

const ErrorsLayout = ({
	children
}: {
	children: React.ReactNode;
}): React.ReactNode => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell bg={LAYOUT_COLORS.BODY_BG} header={{height: 85}}>
			<Container size={isSmallScreen ? 'sm' : 'lg'}>
				<KbMainHeader />
				<AppShellMain bg="body">
					<Flex direction="column">{children}</Flex>
				</AppShellMain>
				<AuthFooter />
			</Container>
		</AppShell>
	);
};

export default ErrorsLayout;
