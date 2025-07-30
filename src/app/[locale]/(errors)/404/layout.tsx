'use client';

import {AppShell, AppShellMain, Container, Flex} from '@mantine/core';
import React from 'react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';
import PublicLayoutHeaderContainer from '@public-module/_lib/components/public-layout/public-layout-header-container';

const ErrorsLayout = ({
	children
}: {
	children: React.ReactNode;
}): React.ReactNode => {
	return (
		<AppShell bg={LAYOUT_COLORS.BODY_BG} header={{height: 85}}>
			<Container size="xl" p="lg">
				<PublicLayoutHeaderContainer />
			</Container>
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
