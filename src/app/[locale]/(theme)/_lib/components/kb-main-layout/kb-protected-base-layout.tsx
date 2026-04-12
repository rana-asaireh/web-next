'use client';

import React from 'react';
import {AppShell, Box, Container} from '@mantine/core';
import {useDisclosure, useElementSize} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import {getMainSideNavLinks} from './utils/main-side-nav-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbMainFooter from '../kb-main-footer/kb-main-footer';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import KbMaintenanceBanner from './kb-maintenance-banner';
import KbTestingModeBanner from './kb-testing-mode-banner';
import {SocketProvider} from '@/providers/socket-provider';

/**
 * KbProtectedBaseLayout and is used to wrap protected pages with common layout elements
 * like header, footer, and main side navigation.
 *
 * @param {IKbMainLayoutProps} props - The properties for the layout component.
 * @param {React.ReactNode} props.children - The child components to be rendered within the layout.
 * @param {Array} [props.subItems] - Optional sub-items for navigation.
 * @return {JSX.Element} The rendered KbProtectedBaseLayout component.
 */

const KbProtectedBaseLayout: React.FC<IKbMainLayoutProps> = ({children, subItems, sideNavItems}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const sideNavList =
		sideNavItems ||
		getMainSideNavLinks({
			t,
			user,
			websiteSettings
		});
	const [isNavbarOpened, {toggle}] = useDisclosure();

	const navbarConfiguration = {
		width: 84,
		breakpoint: isNavbarOpened ? '' : 'md',
		collapsed: {mobile: !isNavbarOpened}
	};

	const {ref: bannersRef, height: bannersHeight} = useElementSize();
	const {ref: headerRef, height: headerHeight} = useElementSize();

	return (
		<SocketProvider>
			<AppShell
				bg={LAYOUT_COLORS.BODY_BG}
				header={{height: bannersHeight + headerHeight}}
				navbar={navbarConfiguration}
				transitionDuration={500}
				transitionTimingFunction="ease-in-out"
			>
				<AppShell.Header>
					<Box ref={bannersRef}>
						<KbMaintenanceBanner />
						{<KbTestingModeBanner />}
					</Box>
					<Container fluid ref={headerRef}>
						<KbMainHeader sideNavList={sideNavList} opened={isNavbarOpened} toggle={toggle} />
					</Container>
				</AppShell.Header>
				{!!sideNavList?.length && (
					<AppShell.Navbar w="84" zIndex={1}>
						<KbMainSideNavigationLinks
							isNavbarOpened={isNavbarOpened}
							navList={sideNavList}
							subItems={subItems}
						/>
					</AppShell.Navbar>
				)}
				<AppShell.Main bg="body">
					<Container fluid m="0" p="md">
						{children}
					</Container>
				</AppShell.Main>
				<AppShell.Footer
					py={{base: 'xs', md: 'md', lg: 'lg'}}
					px={{base: 'xs', md: 'md'}}
					zIndex={2}
					bd="none"
					pos="relative"
				>
					<KbMainFooter />
				</AppShell.Footer>
			</AppShell>
		</SocketProvider>
	);
};

export default KbProtectedBaseLayout;
