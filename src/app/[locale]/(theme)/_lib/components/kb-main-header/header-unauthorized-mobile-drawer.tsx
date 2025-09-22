import React, {ReactNode} from 'react';
import {
	Divider,
	Flex,
	Stack,
	ThemeIcon,
	NavLink,
	Box,
	Text
} from '@mantine/core';
import {IconMenu2, IconX} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {KbDrawer} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {getAuthLinks} from '@theme/_lib/utils/header';
import {useTranslations} from 'next-intl';
import {HeaderLanguageSelector} from './header-language-selector';
import {usePathname} from 'next/navigation';

const HeaderUnauthorizedMobileDrawer = (): ReactNode => {
	const t = useTranslations('auth');
	const [opened, {open, close}] = useDisclosure(false);
	const authLinks = getAuthLinks({t});
	const pathname = usePathname();
	const isActivePath = ({path}: {path: string}) => {
		return pathname === path;
	};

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
				<Flex p="md" justify="space-between" align="center">
					<KbLogo />
					<IconX
						size="24"
						className="cursor-pointer"
						onClick={close}
					/>
				</Flex>

				<Divider />
				<Stack py="lg" gap="md">
					<Box px="md">
						<HeaderLanguageSelector />
					</Box>
					{authLinks?.map(({href, label}) => {
						if (isActivePath({path: href})) return null;

						return (
							<NavLink
								py="sm"
								px="md"
								key={href}
								onClick={close}
								href={href}
								label={
									<Text fz="md" c="misc.3">
										{label}
									</Text>
								}
							></NavLink>
						);
					})}
				</Stack>
			</KbDrawer>
		</>
	);
};

export default HeaderUnauthorizedMobileDrawer;
