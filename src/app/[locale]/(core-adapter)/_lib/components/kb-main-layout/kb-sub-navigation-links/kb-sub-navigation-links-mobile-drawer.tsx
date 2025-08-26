'use client';

import React, {ReactNode} from 'react';
import {Box, ThemeIcon} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {IconChevronLeft, IconChevronRight} from '@tabler/icons-react';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {INavItem} from '../models/kb-main-layout.interface';
import KbSubNavigationLinks from './kb-sub-navigation-links';

const KbSubNavigationLinksMobileDrawer = ({
	subItems
}: {
	subItems: INavItem[];
}): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);
	const locale = useLocale();
	const IconComponent =
		locale == LANGUAGES.ar.abbreviation
			? IconChevronLeft
			: IconChevronRight;

	return (
		<>
			<Box hiddenFrom="md" pos="absolute" top={20} right={-15}>
				<ThemeIcon
					radius="xl"
					size="sm"
					bg="white"
					c="misc.8"
					variant="default"
					className="cursor-pointer"
					onClick={open}
				>
					<IconComponent color="black" size="20" />
				</ThemeIcon>
			</Box>
			<KbDrawer
				onClose={close}
				withHeader={true}
				opened={opened}
				position="left"
			>
				<KbSubNavigationLinks navList={subItems} />
			</KbDrawer>
		</>
	);
};

export default KbSubNavigationLinksMobileDrawer;
