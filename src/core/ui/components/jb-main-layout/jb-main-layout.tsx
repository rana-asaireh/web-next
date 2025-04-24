'use client';

import React from 'react';
import {
	AppShell,
	Box,
	Burger,
	Container,
	Group,
	ScrollArea
} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import JbMainNavigationLinks from '@core/ui/components/jb-main-layout/jb-main-navigation-links';
import {IJbMainLayoutProps} from './models/jb-main-layout.interface';
import MainLayoutHeader from '@users/_lib/components/main-layout/main-layout-header/main-layout-header';
import classes from './styles/jb-main-layout.module.css';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {getNavLinks} from '@/core/utils/nav-links';
import JbLogo from '@core/ui/components/jb-logo/jb-logo';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbLink from '@core/ui/components/jb-link/jb-link';

const JbMainLayout: React.FC<IJbMainLayoutProps> = ({children}) => {
	const t = useTranslations('side_navigation');
	const navList = getNavLinks({t});
	const [opened, {toggle}] = useDisclosure();

	return (
		<AppShell
			bg={LAYOUT_COLORS.BODY_BG}
			header={{height: 80}}
			navbar={{
				width: 250,
				breakpoint: 'lg',
				collapsed: {mobile: !opened}
			}}
			classNames={{
				main: classes.appShellMain
			}}
		>
			<AppShell.Header px="md">
				<Group
					h="100%"
					px={{xs: 'lg', sm: 0}}
					py="md"
					justify="space-between"
				>
					<Group>
						<Burger
							opened={opened}
							onClick={toggle}
							hiddenFrom="lg"
							size="sm"
							w="content"
						/>
						<JbLink
							href={ROUTES.LOGIN}
							styleProps={{display: 'flex'}}
						>
							<JbLogo />
						</JbLink>
					</Group>
					<Box>
						<MainLayoutHeader />
					</Box>
				</Group>
			</AppShell.Header>
			<AppShell.Navbar p="md">
				<ScrollArea scrollbarSize={5}>
					<JbMainNavigationLinks navList={navList} />
				</ScrollArea>
			</AppShell.Navbar>
			<AppShell.Main bg="body">
				<Container fluid m="0" p="lg">
					{children}
				</Container>
			</AppShell.Main>
		</AppShell>
	);
};

export default JbMainLayout;
