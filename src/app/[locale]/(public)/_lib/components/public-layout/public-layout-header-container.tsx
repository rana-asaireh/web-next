'use client';

import {Box, Burger, Flex, Group} from '@mantine/core';
import HeaderActionBar from '@auth/_lib/components/auth-layout/header-action-bar';
import {ROUTES} from '@auth/_lib/constants/constants';
import ForEmployerJobseekerSwitchButton from '@users/_lib/components/main-layout/main-layout-header/for-employer-jobseeker-switch-button/for-employer-jobseeker-switch-button';
import {ReactNode} from 'react';
import {useCurrentUser} from '@providers/current-user-provider';
import usePublicLayoutDrawer from './hooks/use-public-layout-drawer';
import MainLayoutHeaderActionsBar from '@users/_lib/components/main-layout/main-layout-header/main-layout-header-actions-bar';
import {IKbLogo} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import logo from '@public/images/logos/jobbit-logo.webp';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const PublicLayoutHeaderContainer = ({
	logoSchema = {src: logo},
	opened,
	toggle
}: {
	logoSchema?: IKbLogo;
	opened?: boolean;
	toggle?: () => void;
}): ReactNode => {
	const {user, loading} = useCurrentUser();
	const accessToken = !!user?.accessToken;
	const {shouldShowSwitchButton} = usePublicLayoutDrawer();

	return (
		<>
			<Group justify="space-between" align="center">
				<Group>
					{toggle && (
						<Burger
							opened={opened}
							onClick={toggle}
							hiddenFrom="lg"
							size="sm"
							w="content"
						/>
					)}
					<KbLink href={ROUTES.LOGIN}>
						<KbLogo schema={logoSchema} />
					</KbLink>
				</Group>

				{!loading && (
					<Box>
						{accessToken ? (
							<Flex gap="md">
								<Box ps={{lg: 'md'}} visibleFrom="sm">
									{shouldShowSwitchButton && (
										<ForEmployerJobseekerSwitchButton />
									)}
								</Box>
								<Flex
									w="100%"
									justify="space-between"
									align="center"
								>
									<MainLayoutHeaderActionsBar />
								</Flex>
							</Flex>
						) : (
							<Group>
								<HeaderActionBar />
								<Box visibleFrom="sm">
									{shouldShowSwitchButton && (
										<ForEmployerJobseekerSwitchButton />
									)}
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
