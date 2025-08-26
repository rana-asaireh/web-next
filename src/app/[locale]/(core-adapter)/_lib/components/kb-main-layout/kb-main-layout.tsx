'use client';

import React from 'react';
import {AppShell, Container} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import classes from './styles/kb-main-layout.module.css';
import {useTranslations} from 'next-intl';
import KbMainHeader from '@core-adapter/_lib/components/kb-main-header/kb-main-header';
import {useCurrentUser} from '@providers/current-user-provider';
import {getMainNavLinks} from './utils/nav-links';
import KbMainNavigationLinks from './kb-main-navigation-links';
import {IKbMainLayoutProps} from './models/kb-main-layout.interface';
import KbMainLayoutContent from './kb-main-layout-content';
import {useScreen} from '@bloovo/web-core/hooks';
import {isNullable} from '@bloovo/web-core/utils';
import {
	LAYOUT_COLORS,
	SCREEN_BREAK_POINTS_NUMBERS
} from '@bloovo/web-core/theme';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';

const KbMainLayout: React.FC<IKbMainLayoutProps> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const {isXXLScreen} = useScreen();

	const userData = {...user, permissions} as IUserLoginData;
	const navList = getMainNavLinks({t, user: userData});
	const [opened, {toggle}] = useDisclosure();
	const isMoreThanXXLScreen =
		!isNullable({value: isXXLScreen}) && !isXXLScreen;

	const navbarConfiguration = {
		width: 84,
		breakpoint: 'md',
		collapsed: {mobile: !opened}
	};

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
				<Container size={SCREEN_BREAK_POINTS_NUMBERS.xxl}>
					<KbMainHeader opened={opened} toggle={toggle} />
				</Container>
			</AppShell.Header>
			<AppShell.Navbar display={!isMoreThanXXLScreen ? 'flex' : 'none'}>
				<KbMainNavigationLinks navList={navList} />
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
