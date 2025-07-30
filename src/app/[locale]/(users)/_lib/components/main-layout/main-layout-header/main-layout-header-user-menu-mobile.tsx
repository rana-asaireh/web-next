'use client';

import React, {ReactNode} from 'react';
import {Group, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {getIcons} from '@users/_lib/components/main-layout/main-layout-header/utils/main-layout-header';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import PublicLayoutDrawer from '@public-module/_lib/components/public-layout/public-layout-drawer';
import {useRouter} from 'next/navigation';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import MainLayoutHeaderUserMenuAvatar from './main-layout-header-user-menu-avatar';
import {useCurrentUser} from '@/providers/current-user-provider';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbDrawer} from '@bloovo/web-core/ui';

const MainLayoutHeaderUserMenuMobile = (): ReactNode => {
	const t = useTranslations();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const [opened, {open, close}] = useDisclosure(false);
	const router = useRouter();
	const icons = getIcons({router});
	const {data, isLoading} = useKbFetch<IEmployer>({
		url: API_LINKS.EMPLOYER_PROFILE,
		shouldHitApi: isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.EMPLOYEE]
		})
	});
	const {user} = useCurrentUser();
	const handleDrawerAction = ({action}: {action?: () => void}): void => {
		if (action) {
			action();
		}
		close();
	};

	return (
		<>
			<Group gap="sm" onClick={open} className="cursor-pointer">
				<MainLayoutHeaderUserMenuAvatar
					companyLogo={data?.companyLogo}
					apiLoading={isLoading || !user?.type}
				/>
			</Group>
			<KbDrawer
				onClose={close}
				withHeader={false}
				size="86%"
				opened={opened}
			>
				<PublicLayoutDrawer onClose={close}>
					<Stack gap="xl">
						{icons.map(({text, action}, index) => {
							return (
								<Text
									key={`${index}-${text}`}
									fz={24}
									onClick={() => handleDrawerAction({action})}
									className="cursor-pointer"
								>
									{t(`employer.${text}`)}
								</Text>
							);
						})}
					</Stack>
				</PublicLayoutDrawer>
			</KbDrawer>
		</>
	);
};

export default MainLayoutHeaderUserMenuMobile;
