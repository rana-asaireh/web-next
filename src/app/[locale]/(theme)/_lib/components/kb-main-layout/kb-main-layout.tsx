'use client';

import React from 'react';
import {
	AppShell,
	AppShellFooter,
	AppShellHeader,
	AppShellMain,
	AppShellNavbar,
	Card,
	Container,
	Flex
} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useKbMainLayout} from './hooks/use-kb-main-layout';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import KbMainHeader from '@theme/_lib/components/kb-main-header/kb-main-header';
import KbMainSideNavigationLinks from './kb-main-side-navigation-links/kb-main-side-navigation-links';
import KbSubSideNavigationLinks from './kb-sub-side-navigation-links/kb-sub-side-navigation-links';
import KbMainFooter from '../kb-main-footer/kb-main-footer';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children, subItems}) => {
	const [isNavbarOpened, {toggle}] = useDisclosure();
	const {
		subSideBarCardRef,
		footerRef,
		sideNavList,
		navbarConfiguration,
		navbarOffset
	} = useKbMainLayout({
		isNavbarOpened
	});

	return (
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
							ref={subSideBarCardRef}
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
				<KbMainFooter />
			</AppShellFooter>
		</AppShell>
	);
};

export default KbMainLayout;
