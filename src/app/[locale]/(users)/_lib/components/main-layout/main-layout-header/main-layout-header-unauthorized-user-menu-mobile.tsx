import React, {ReactNode} from 'react';
import {Stack, ThemeIcon} from '@mantine/core';
import {IconMenu3} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import AuthUnauthorizedLinks from '@auth/_lib/components/auth-layout/auth-unauthorized-links';
import PublicLayoutDrawer from '@public-module/_lib/components/public-layout/public-layout-drawer';
import {KbDrawer} from '@bloovo/web-core/ui';

const MainLayoutHeaderUnauthorizedUserMenuMobile = (): ReactNode => {
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<>
			<ThemeIcon
				size="lg"
				className="cursor-pointer"
				onClick={open}
				radius="xl"
			>
				<IconMenu3 />
			</ThemeIcon>

			<KbDrawer
				onClose={close}
				opened={opened}
				withHeader={false}
				size={'86%'}
			>
				<PublicLayoutDrawer onClose={close}>
					<Stack gap="xl">
						<AuthUnauthorizedLinks size="24" onClose={close} />
					</Stack>
				</PublicLayoutDrawer>
			</KbDrawer>
		</>
	);
};

export default MainLayoutHeaderUnauthorizedUserMenuMobile;
