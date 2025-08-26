'use client';

import React from 'react';
import KbMainLayout from '@core-adapter/_lib/components/kb-main-layout/kb-main-layout';
import {useCurrentUser} from '@/providers/current-user-provider';
import {useUserPermissions} from '@/providers/user/user-permissions-provider';
import {useTranslations} from 'next-intl';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {getJobsSideMenuLinks} from './_lib/constants/sub-menu-items';

const RootLayout: React.FC<{children: React.ReactNode}> = ({children}) => {
	const t = useTranslations('side_navigation');
	const {user} = useCurrentUser();
	const {permissions} = useUserPermissions();
	const userData = {...user, permissions} as IUserLoginData;
	const jobsSideMenuLinks = getJobsSideMenuLinks({t, user: userData});

	return <KbMainLayout subItems={jobsSideMenuLinks}>{children}</KbMainLayout>;
};

export default RootLayout;
