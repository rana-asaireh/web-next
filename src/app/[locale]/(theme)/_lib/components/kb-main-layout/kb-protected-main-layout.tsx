'use client';

import React from 'react';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {useTranslations} from 'next-intl';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {getMainSideNavLinks} from '@theme/_lib/components/kb-main-layout/utils/main-side-nav-links';
import {useDisclosure, useElementSize} from '@mantine/hooks';
import {AppShell, Box, Container} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import KbMaintenanceBanner from '@theme/_lib/components/kb-main-layout/kb-maintenance-banner';
import KbTestingModeBanner from '@theme/_lib/components/kb-main-layout/kb-testing-mode-banner';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainFooter from '@theme/_lib/components/kb-main-footer/kb-main-footer';
import KbMainSideNavigationLinks from '@theme/_lib/components/kb-main-layout/kb-main-side-navigation-links/kb-main-side-navigation-links';
import {SocketProvider} from '@providers/socket-provider';

/** * KbProtectedMainLayout is a layout component that wraps protected pages
 * with a common layout structure including header, footer, and side navigation.
 * @param {IKbMainLayoutProps} props - The properties for the layout component.
 * @param {React.ReactNode} props.children - The child components to be rendered within the layout.
 * @param {Array} [props.subItems] - Optional sub-items for navigation.
 * @return {JSX.Element} The rendered KbProtectedMainLayout component.
 */
const KbProtectedMainLayout: React.FC<IKbMainLayoutProps> = ({children, subItems}) => {
	const t = useTranslations('side_navigation');
	const {userFullData: user} = useCurrentUserContext();
	const {settings: websiteSettings} = useWebsiteSettings();
	const sideNavList = getMainSideNavLinks({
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

export default KbProtectedMainLayout;
