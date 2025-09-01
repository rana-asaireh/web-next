'use client';

import React from 'react';
import {
	AppShell,
	AppShellFooter,
	AppShellHeader,
	AppShellMain,
	AppShellNavbar,
	Container
} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import {useCurrentUser} from '@providers/current-user-provider';
import {getMainSideNavLinks} from './utils/main-side-nav-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbMainFooter from '../kb-main-footer/kb-main-footer';
import KbMainLayoutContent from './kb-main-layout-content';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children, subItems}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const userData = {...user, permissions} as IUserLoginData;
	const sideNavList = getMainSideNavLinks({t, user: userData});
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
				header={{height: 80}}
				navbar={navbarConfiguration}
				transitionDuration={500}
				transitionTimingFunction="ease-in-out"
			>
				<AppShellHeader>
					<Container fluid>
						<KbMainHeader opened={isNavbarOpened} toggle={toggle} />
					</Container>
				</AppShellHeader>
				<AppShellNavbar w="84" zIndex={1}>
					<KbMainSideNavigationLinks
						isNavbarOpened={isNavbarOpened}
						navList={sideNavList}
						subItems={subItems}
					/>
				</AppShellNavbar>
				<AppShellMain bg="body">
					<KbMainLayoutContent subItems={subItems}>
						{children}
					</KbMainLayoutContent>
				</AppShellMain>
				<AppShellFooter p="lg" zIndex={2} bd="none" pos="relative">
					<Container fluid>
						<KbMainFooter />
					</Container>
				</AppShellFooter>
			</AppShell>
		</>
	);
};

export default KbMainLayout;
