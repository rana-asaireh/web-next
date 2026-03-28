'use client';

import {AppShell, Container, Box} from '@mantine/core';
import React, {ReactNode} from 'react';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';
import {useScreen} from '@bloovo/web-core/hooks';

const PublicJobsLayout = ({children}: {children: React.ReactNode}): ReactNode => {
	const {isSmallScreen} = useScreen();

	return (
		<AppShell header={{height: 77}}>
			<AppShell.Header bg="white" withBorder={false}>
				<Container size={isSmallScreen ? 'sm' : 'lg'} h="100%">
					<KbMainHeader />
				</Container>
			</AppShell.Header>

			<AppShell.Main bg="#F8F9FA">
				<Container size={isSmallScreen ? 'sm' : 'lg'} py="md">
					{children}
				</Container>
				<Box bg="white" py="md" style={{borderTop: '1px solid #eaeaea'}}>
					<Container size={isSmallScreen ? 'sm' : 'lg'}>
						<KbMainFooter />
					</Container>
				</Box>
			</AppShell.Main>
		</AppShell>
	);
};

export default PublicJobsLayout;
