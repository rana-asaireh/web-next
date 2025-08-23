import React, {ReactNode} from 'react';
import {Divider, Flex, Stack, ThemeIcon, NavLink, Box} from '@mantine/core';
import {IconMenu2, IconX} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {getAuthLinks} from '@core-adapter/_lib/utils/header';
import {useTranslations} from 'next-intl';
import {HeaderLanguageSelector} from './header-language-selector';

const HeaderUnauthorizedMobileDrawer = (): ReactNode => {
	const t = useTranslations('auth');
	const [opened, {open, close}] = useDisclosure(false);
	const authLinks = getAuthLinks({t});

	return (
		<>
			<ThemeIcon
				size="md"
				className="cursor-pointer"
				onClick={open}
				radius="sm"
			>
				<IconMenu2 />
			</ThemeIcon>

			<KbDrawer
				onClose={close}
				opened={opened}
				withHeader={false}
				size="sm"
			>
				<Flex p="sm" justify="space-between" align="center">
					<KbLogo />
					<ThemeIcon
						size="sm"
						radius="xl"
						bg="misc.2"
						c="white"
						className="cursor-pointer"
						onClick={close}
					>
						<IconX size={20} />
					</ThemeIcon>
				</Flex>

				<Divider />
				<Stack p="sm" gap="md">
					{authLinks?.map(({href, label}) => {
						return (
							<NavLink
								key={href}
								onClick={close}
								href={href}
								label={label}
							></NavLink>
						);
					})}
					<Box mt="lg">
						<HeaderLanguageSelector />
					</Box>
				</Stack>
			</KbDrawer>
		</>
	);
};

export default HeaderUnauthorizedMobileDrawer;
