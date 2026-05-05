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
import {usePathname, useRouter} from 'next/navigation';
import {INavItem} from '../kb-main-layout/models/kb-main-layout.interface';
import SubscriptionExpiry from '@system-admin/_lib/components/subscription-expiry/subscription-expiry';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {SUBSCRIPTION_EXPIRY_PERMISSIONS} from '@system-admin/_lib/permissions/subscription-expiry.permission';
import {excludeLocaleFromPath} from '@core-adapter/_lib/utils/general';
import {ROUTES} from '@auth/_lib/constants/routes.constants';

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
	const pathname = usePathname();
	const router = useRouter();
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const {isVisible: canViewSubscriptionExpiry} = SUBSCRIPTION_EXPIRY_PERMISSIONS.canViewSubscriptionExpiry({
		user,
		websiteSettings
	});

	return (
		<Flex
			justify="space-between"
			mih={HEADER_HEIGHT}
			align={'center'}
			w="100%"
			gap={{base: 'md', md: 'lg'}}
			{...(canViewSubscriptionExpiry && {
				gap: 0,
				align: 'stretch',
				direction: {md: 'column', lg: 'row'},
				wrap: 'wrap',
				py: 'sm'
			})}
		>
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
				{excludeLocaleFromPath({pathname}) !== ROUTES.NOT_FOUND && (
					<Box visibleFrom="md">
						<SubscriptionExpiry />
					</Box>
				)}
			</Flex>
			{loading ? (
				isLogged && <KbMainHeaderLoading />
			) : (
				<Flex justify={canViewSubscriptionExpiry ? 'end' : ''}>
					{isLogged ? (
						<HeaderAuthorizedActionsBar />
					) : (
						<Group>
							<HeaderUnauthorizedActionBar />
						</Group>
					)}
				</Flex>
			)}
		</Flex>
	);
};

export default KbMainHeader;
