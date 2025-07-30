'use client';

import React from 'react';
import {AppShell, Container, ScrollArea} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import classes from './styles/kb-main-layout.module.css';
import {useTranslations} from 'next-intl';
import PublicLayoutHeaderContainer from '@public-module/_lib/components/public-layout/public-layout-header-container';
import {useCurrentUser} from '@providers/current-user-provider';
import {getNavLinks} from './utils/nav-links';
import KbMainNavigationLinks from './kb-main-navigation-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import KbMainLayoutContent from './kb-main-layout-content';
import {useScreen} from '@bloovo/web-core/hooks';
import {isNullable} from '@bloovo/web-core/utils';
import {
	LAYOUT_COLORS,
	SCREEN_BREAK_POINTS_NUMBERS
} from '@bloovo/web-core/theme';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const navList = getNavLinks({t, user});
	const [opened, {toggle}] = useDisclosure();
	const {isXXLScreen} = useScreen();
	const isMoreThanXXLScreen =
		!isNullable({value: isXXLScreen}) && !isXXLScreen;
	//to hide the side nav if the screen size is more than isXXLScreen
	const navbarConfiguration = !isMoreThanXXLScreen
		? {
			width: 250,
			breakpoint: 'lg',
			collapsed: {mobile: !opened}
		}
		: undefined;

	return (
		<AppShell
			bg={LAYOUT_COLORS.BODY_BG}
			header={{height: 80}}
			navbar={navbarConfiguration}
			classNames={{
				main: classes.appShellMain
			}}
		>
			<AppShell.Header>
				<Container
					size={SCREEN_BREAK_POINTS_NUMBERS.xxl}
					h="100%"
					px={{base: 'md', xxl: 'xl'}}
					py="md"
				>
					<PublicLayoutHeaderContainer
						opened={opened}
						toggle={toggle}
					/>
				</Container>
			</AppShell.Header>
			<AppShell.Navbar
				p="md"
				display={!isMoreThanXXLScreen ? 'flex' : 'none'}
			>
				<ScrollArea scrollbarSize={5}>
					<KbMainNavigationLinks navList={navList} />
				</ScrollArea>
			</AppShell.Navbar>
			<AppShell.Main bg="body">
				<KbMainLayoutContent
					isMoreThanXXLScreen={isMoreThanXXLScreen}
					navList={navList}
				>
					{children}
				</KbMainLayoutContent>
			</AppShell.Main>
		</AppShell>
	);
};

export default KbMainLayout;
