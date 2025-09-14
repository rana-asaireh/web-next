'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import {getMainSideNavLinks} from './utils/main-side-nav-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	IUserLightDataWithPermissions,
	IUserLoginData
} from '@users/_lib/models/user-data.interface';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbMainFooter from '../kb-main-footer/kb-main-footer';
import KbMainLayoutContent from './kb-main-layout-content';
import {HEADER_HEIGHT} from '@theme/_lib/constants/theme.constant';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({
	children,
	subItems,
	isLoadingSideNav
}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userFullData} = useCurrentUserContext();
	const userData = {
		...userFullData,
		permissions
	} as IUserLightDataWithPermissions;
	const {settings} = useWebsiteSettings();

	const sideNavList = getMainSideNavLinks({
		t,
		user: userData as IUserLoginData,
		websiteSettings: settings
	});
	const [isNavbarOpened, {toggle}] = useDisclosure();

	const navbarConfiguration = {
		width: 84,
		breakpoint: isNavbarOpened ? '' : 'md',
		collapsed: {mobile: !isNavbarOpened}
	};

	return (
		<>
			<AppShell
				bg={LAYOUT_COLORS.BODY_BG}
				header={{height: HEADER_HEIGHT}}
				navbar={navbarConfiguration}
				transitionDuration={500}
				transitionTimingFunction="ease-in-out"
			>
				<AppShell.Header>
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
					<KbMainLayoutContent
						isLoadingSideNav={isLoadingSideNav}
						subItems={subItems}
					>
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
