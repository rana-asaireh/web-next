'use client';

import {ActionIcon, Box, Burger, Flex, Group} from '@mantine/core';
import {ReactNode} from 'react';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import HeaderUnauthorizedActionBar from './header-unauthorized-action-bar';
import KbMainHeaderLoading from './kb-main-header-loading';
import HeaderAuthorizedActionsBar from '@theme/_lib/components/kb-main-header/header-authorized-actions-bar';
import {HEADER_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';

const KbMainHeader = ({
	opened,
	toggle
}: {
	opened?: boolean;
	toggle?: () => void;
}): ReactNode => {
	const {userLightData, loading} = useCurrentUserContext();
	const accessToken = !!userLightData?.accessToken;

	return (
		<Flex align="center" mx="0">
			<Flex
				justify="space-between"
				h={HEADER_HEIGHT}
				align="center"
				w="100%"
			>
				<Group align="center">
					{toggle && (
						<ActionIcon
							hiddenFrom="md"
							color="misc.2"
							radius="md"
							size="sm"
							variant="outline"
							component={Box}
						>
							<Burger
								opened={opened}
								onClick={toggle}
								size="sm"
							/>
						</ActionIcon>
					)}
					<KbLink href={ANGULAR_ROUTES.AUTH}>
						<KbLogo />
					</KbLink>
				</Group>
				{loading ? (
					accessToken && <KbMainHeaderLoading />
				) : (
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
			</Flex>
		</Flex>
	);
};

export default KbMainHeader;
