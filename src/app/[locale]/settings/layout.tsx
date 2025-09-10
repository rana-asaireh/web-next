'use client';

import React from 'react';
import {Container} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {getSettingsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserLightDataWithPermissions;
	const settingsSideMenuLinks = getSettingsSideMenuLinks({t, user: userData});

	return (
		<KbProtectedMainLayout subItems={settingsSideMenuLinks}>
			<Container fluid px="xs">
				{children}
			</Container>
		</KbProtectedMainLayout>
	);
};

export default RootLayout;
