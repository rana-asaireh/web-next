'use client';

import React from 'react';
import {Container} from '@mantine/core';
import KbMainLayout from '@core-adapter/_lib/components/kb-main-layout/kb-main-layout';
import {useTranslations} from 'next-intl';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {useCurrentUser} from '@/providers/current-user-provider';
import {IUserLoginData} from '../(users)/_lib/models/user-data.interface';
import {getSettingsSideMenuLinks} from './_lib/constants/sub-menu-items';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const userData = {...user, permissions} as IUserLoginData;
	const settingsSideMenuLinks = getSettingsSideMenuLinks({t, user: userData});

	return (
		<KbMainLayout subItems={settingsSideMenuLinks}>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbMainLayout>
	);
};

export default RootLayout;
