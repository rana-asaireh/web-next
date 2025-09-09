'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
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
	TESTING_MODE_BANNER_HEIGHT
} from '@theme/_lib/constants/theme.constant';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbTestingModeBannerWrapper from './kb-testing-mode-banner-wrapper';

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
	const {enable_testing_mode = false} = settings || {};

	const navbarConfiguration = {
		width: 84,
		breakpoint: isNavbarOpened ? '' : 'md',
		collapsed: {mobile: !isNavbarOpened}
	};

	const headerHeight = enable_testing_mode
		? HEADER_HEIGHT + TESTING_MODE_BANNER_HEIGHT
		: HEADER_HEIGHT;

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
					<KbTestingModeBannerWrapper>
						<Container fluid>
							<KbMainHeader
								opened={isNavbarOpened}
								toggle={toggle}
							/>
						</Container>
					</KbTestingModeBannerWrapper>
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
