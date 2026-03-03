'use client';

import {ActionIcon, Box, Burger, Button, Flex, Group} from '@mantine/core';
import {ReactNode} from 'react';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import HeaderUnauthorizedActionBar from './header-unauthorized-action-bar';
import KbMainHeaderLoading from './kb-main-header-loading';
import HeaderAuthorizedActionsBar from '@theme/_lib/components/kb-main-header/header-authorized-actions-bar';
import {HEADER_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {ANGULAR_ROUTES} from '@core-adapter/_lib/constant/angular-routes';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {useRouter} from 'next/navigation';
import {INavItem} from '../kb-main-layout/models/kb-main-layout.interface';

const KbMainHeader = ({
	opened,
	toggle,
	sideNavList
}: {
	opened?: boolean;
	toggle?: () => void;
	sideNavList?: INavItem[];
}): ReactNode => {
	const {userFullData, loading} = useCurrentUserContext();
	const isLogged = !!userFullData?._id;
	const router = useRouter();

	return (
		<Flex justify="space-between" h={HEADER_HEIGHT} align="center" w="100%" gap={{base: 'md', md: 'lg'}}>
			<Flex align="center" wrap="nowrap" gap={{base: 'sm', sm: 'lg'}}>
				{toggle && !!sideNavList?.length && (
					<ActionIcon hiddenFrom="md" color="misc.2" radius="md" size="sm" variant="outline" component={Box}>
						<Burger opened={opened} onClick={toggle} size="sm" />
					</ActionIcon>
				)}
				<Button
					component="a"
					variant="transparent"
					h="fit-content"
					p={0}
					onClick={() => {
						handleRouting({
							targetUrl: ANGULAR_ROUTES.HOME_PAGE,
							router,
							withLocale: false
						});
					}}
				>
					<KbLogo />
				</Button>
			</Flex>
			{loading ? (
				isLogged && <KbMainHeaderLoading />
			) : (
				<Box>
					{isLogged ? (
						<Flex gap="md">
							<Flex w="100%" justify="space-between" align="center">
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
	);
};

export default KbMainHeader;
