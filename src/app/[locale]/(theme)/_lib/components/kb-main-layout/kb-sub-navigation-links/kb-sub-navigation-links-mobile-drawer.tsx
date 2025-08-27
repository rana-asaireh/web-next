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
	const isArabic = locale === LANGUAGES.ar.abbreviation;
	const IconComponent = isArabic ? IconChevronLeft : IconChevronRight;

	return (
		<>
			<Box
				hiddenFrom="md"
				pos="absolute"
				top={20}
				right={isArabic ? 'unset' : -15}
				left={isArabic ? -15 : 'unset'}
			>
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
