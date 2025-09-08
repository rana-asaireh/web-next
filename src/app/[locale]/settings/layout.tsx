'use client';

import React from 'react';
import {Container} from '@mantine/core';
import KbMainLayout from '@theme/_lib/components/kb-main-layout/kb-main-layout';
import {useTranslations} from 'next-intl';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {getSettingsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserLightDataWithPermissions;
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
