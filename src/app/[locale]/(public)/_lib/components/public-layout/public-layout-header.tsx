'use client';

import {Box, Burger, Flex, Group} from '@mantine/core';
import {ROUTES} from '@auth/_lib/constants/constants';
import {ReactNode} from 'react';
import {useCurrentUser} from '@providers/current-user-provider';
import {IKbLogo} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import logo from '@public/images/logos/logo.ico';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import HeaderUnauthorizedActionBar from '../header/header-unauthorized-action-bar';
import HeaderAuthorizedActionsBar from '@public-module/_lib/components/header/header-authorized-actions-bar';

const PublicLayoutHeader = ({
	logoSchema,
	opened,
	toggle
}: {
	logoSchema?: IKbLogo;
	opened?: boolean;
	toggle?: () => void;
}): ReactNode => {
	const {user, loading} = useCurrentUser();
	const accessToken = !!user?.accessToken;
	const schema = logoSchema || {height: 60, width: 60, src: logo};

	return (
		<Box mah="95px" mx="0" py="sm">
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
						<KbLogo schema={schema} />
					</KbLink>
				</Group>

				{!loading && (
					<Box>
						{accessToken ? (
							<Flex gap="md">
								<Flex
									w="100%"
									justify="space-between"
									align="center"
								>
									<HeaderAuthorizedActionsBar />
								</Flex>
							</Flex>
						) : (
							<Group>
								<HeaderUnauthorizedActionBar />
							</Group>
						)}
					</Box>
				)}
			</Group>
		</Box>
	);
};

export default PublicLayoutHeader;
