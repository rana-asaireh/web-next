'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import {useDisclosure, useHeadroom} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import {getMainSideNavLinks} from './utils/main-side-nav-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbMainFooter from '../kb-main-footer/kb-main-footer';
import KbMainLayoutContent from './kb-main-layout-content';
import {
	HEADER_HEIGHT,
	BANNER_HEIGHT
} from '@theme/_lib/constants/theme.constant';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbSystemBanner from './kb-system-banner';
import {isAdmin} from '@users/_lib/utils/user-type';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children, subItems}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserLightDataWithPermissions;
	const sideNavList = getMainSideNavLinks({t, user: userData});
	const [isNavbarOpened, {toggle}] = useDisclosure();
	const {settings} = useWebsiteSettings();
	const {
		enable_testing_mode = false,
		enable_expired_system = false,
		system_remaining_days
	} = settings || {};

	const shouldShowSystemExpirationDateBanner =
		isAdmin({userType: userData.type}) &&
		enable_expired_system &&
		system_remaining_days &&
		system_remaining_days <= 14;

	const navbarConfiguration = {
		width: 84,
		breakpoint: isNavbarOpened ? '' : 'md',
		collapsed: {mobile: !isNavbarOpened}
	};
	const pinned = useHeadroom({fixedAt: 15});

	const hideTestingModeBanner = pinned ? enable_testing_mode : false;

	const headerHeight =
		HEADER_HEIGHT +
		(shouldShowSystemExpirationDateBanner && hideTestingModeBanner
			? BANNER_HEIGHT * 2
			: shouldShowSystemExpirationDateBanner || hideTestingModeBanner
				? BANNER_HEIGHT
				: 0);

	return (
		<>
			<AppShell
				bg={LAYOUT_COLORS.BODY_BG}
				header={{height: headerHeight}}
				navbar={navbarConfiguration}
				transitionDuration={500}
				transitionTimingFunction="ease-in-out"
			>
				<AppShell.Header>
					{hideTestingModeBanner && <KbSystemBanner />}
					{shouldShowSystemExpirationDateBanner && (
						<KbSystemBanner remainingDays={system_remaining_days} />
					)}
					<Container fluid>
						<KbMainHeader opened={isNavbarOpened} toggle={toggle} />
					</Container>
				</AppShell.Header>
				<AppShell.Navbar w="84" zIndex={1}>
					<KbMainSideNavigationLinks
						isNavbarOpened={isNavbarOpened}
						navList={sideNavList}
						subItems={subItems}
					/>
				</AppShell.Navbar>
				<AppShell.Main bg="body">
					<KbMainLayoutContent subItems={subItems}>
						{children}
					</KbMainLayoutContent>
				</AppShell.Main>
				<AppShell.Footer
					py="lg"
					px="md"
					zIndex={2}
					bd="none"
					pos="relative"
				>
					<KbMainFooter />
				</AppShell.Footer>
			</AppShell>
		</>
	);
};

export default KbMainLayout;
