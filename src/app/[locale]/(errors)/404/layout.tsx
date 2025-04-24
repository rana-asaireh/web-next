'use client';

import {AppShell, AppShellMain, Container, Flex} from '@mantine/core';
import React from 'react';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import Error404Header from '@errors/_lib/components/404/error-404-header/error-404-header';

const ErrorsLayout = ({
	children
}: {
	children: React.ReactNode;
}): React.ReactNode => {
	return (
		<AppShell bg={LAYOUT_COLORS.BODY_BG} header={{height: 85}}>
			<Error404Header />
			<AppShellMain bg="body">
				<Container fluid m="0">
					<Flex direction="column">{children}</Flex>
				</Container>
			</AppShellMain>
			<AuthFooter />
		</AppShell>
	);
};

export default ErrorsLayout;
