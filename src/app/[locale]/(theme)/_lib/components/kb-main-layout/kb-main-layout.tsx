'use client';

import React, {useMemo} from 'react';
import {
	AppShell,
	AppShellFooter,
	AppShellHeader,
	AppShellMain,
	AppShellNavbar,
	AppShellNavbarConfiguration,
	Card,
	Container,
	Flex,
	rem,
	useMatches
} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import {useCurrentUser} from '@providers/current-user-provider';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useKbMainLayout} from './hooks/use-kb-main-layout';
import {getMainSideNavLinks} from './utils/main-side-nav-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import AuthFooter from '@auth/_lib/components/auth-layout/auth-layout-footer';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children, subItems}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const [isNavbarOpened, {toggle}] = useDisclosure();
	const {cardRef: subNavCardRef, footerRef} = useKbMainLayout();
	const width = {base: 84, md: 380};

	const userData = useMemo(
		() => ({...user, permissions}) as IUserLoginData,
		[user, permissions]
	);

	const sideNavList = useMemo(
		() => getMainSideNavLinks({t, user: userData}),
		[t, userData]
	);

	const navbarConfiguration: AppShellNavbarConfiguration = useMemo(
		() => ({
			width,
			breakpoint: isNavbarOpened ? 'base' : 'md',
			collapsed: {mobile: !isNavbarOpened}
		}),
		[isNavbarOpened]
	);

	const navbarOffset = useMatches({
		base: isNavbarOpened ? rem(width.base) : '0',
		md: rem(width.md)
	});

	return (
		<>
			<AppShell
				bg={LAYOUT_COLORS.BODY_BG}
				header={{height: 80}}
				footer={{height: 98}}
				navbar={navbarConfiguration}
				transitionDuration={500}
				transitionTimingFunction="ease-in-out"
				style={{'--app-shell-navbar-offset': navbarOffset}}
			>
				<AppShellHeader>
					<Container fluid>
						<KbMainHeader toggle={toggle} />
					</Container>
				</AppShellHeader>
				<AppShellNavbar bg="none" bd="none" zIndex={0} h="100%">
					<Flex gap="md" direction="row" h="100%">
						<KbMainSideNavigationLinks
							isNavbarOpened={isNavbarOpened}
							navList={sideNavList}
							subItems={subItems}
						/>
						{subItems && (
							<Card
								ref={subNavCardRef}
								visibleFrom="md"
								mt="sm"
								mb="xl"
								p="0"
								w="100%"
								maw={276}
							>
								<KbSubSideNavigationLinks navList={subItems} />
							</Card>
						)}
					</Flex>
				</AppShellNavbar>
				<AppShellMain bg="body">
					<Container fluid mt="md">
						{children}
					</Container>
				</AppShellMain>
				<AppShellFooter pos="relative" ref={footerRef} bd="none">
					<AuthFooter />
				</AppShellFooter>
			</AppShell>
		</>
	);
};

export default KbMainLayout;
