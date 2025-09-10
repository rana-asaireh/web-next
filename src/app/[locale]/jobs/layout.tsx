'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {IUserLightDataWithPermissions} from '@users/_lib/models/user-data.interface';
import {getJobsSideMenuLinks} from './_lib/constants/sub-menu-items';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import KbProtectedMainLayout from '@theme/_lib/components/kb-main-layout/kb-protected-main-layout';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {permissions, userLightData} = useCurrentUserContext();
	const userData = {
		...userLightData,
		permissions
	} as IUserLightDataWithPermissions;
	const jobsSideMenuLinks = getJobsSideMenuLinks({t, user: userData});

	return (
		<KbProtectedMainLayout subItems={jobsSideMenuLinks}>
			{children}
		</KbProtectedMainLayout>
	);
};

export default RootLayout;
