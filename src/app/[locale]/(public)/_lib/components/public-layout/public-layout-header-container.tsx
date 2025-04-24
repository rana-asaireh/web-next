'use client';

import {Box, Flex, Group} from '@mantine/core';
import HeaderActionBar from '@auth/_lib/components/auth-layout/header-action-bar';
import MainLayoutHeader from '@users/_lib/components/main-layout/main-layout-header/main-layout-header';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import JbLogo from '@/core/ui/components/jb-logo/jb-logo';
import ForEmployerJobseekerSwitchButton from '@users/_lib/components/main-layout/main-layout-header/for-employer-jobseeker-switch-button/for-employer-jobseeker-switch-button';
import {ReactNode} from 'react';
import {useCurrentUser} from '@/core/context/current-user-provider';

const PublicLayoutHeaderContainer = (): ReactNode => {
	const {user, loading} = useCurrentUser();
	const accessToken = !!user?.accessToken;

	return (
		<>
			<Group justify="space-between" align="center">
				<JbLink href={ROUTES.LOGIN}>
					<JbLogo schema={{height: 42, width: 144}} />
				</JbLink>
				{!loading && (
					<Box>
						{accessToken ? (
							<Flex gap="md">
								<Box ps={{lg: 'md'}} visibleFrom="sm">
									<ForEmployerJobseekerSwitchButton />
								</Box>
								<MainLayoutHeader />
							</Flex>
						) : (
							<Group>
								<HeaderActionBar />
								<Box visibleFrom="sm">
									<ForEmployerJobseekerSwitchButton />
								</Box>
							</Group>
						)}
					</Box>
				)}
			</Group>
		</>
	);
};

export default PublicLayoutHeaderContainer;
