'use client';

import React, {ReactNode} from 'react';
import {Group, Menu} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {logout} from '@auth/_lib/utils/authorization-managment';
import useJbFetch from '@hooks/use-jb-fetch';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {ROUTES} from '@auth/_lib/constants/constants';
import {USER_TYPE} from '@/core/constants/general';
import MainLayoutHeaderUserInfo from './main-layout-header-user-info';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import MainLayoutHeaderUserMenuAvatar from './main-layout-header-user-menu-avatar';
import {useCurrentUser} from '@/core/context/current-user-provider';

const MainLayoutHeaderUserMenu = (): ReactNode => {
	const t = useTranslations('employer');
	const {user: userData} = useCurrentUser();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const {companyName, fullName, type} = userData || {};
	const userName = companyName || fullName || '';
	const {data, isLoading} = useJbFetch<IEmployer>({
		url: API_LINKS.EMPLOYER_PROFILE,
		shouldHitApi: isAllowedUserTypeToPerformAction({
			userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.EMPLOYEE]
		})
	});
	const goToSystem = () => {
		window.location.href = ROUTES.LOGIN;
	};

	return (
		<Menu withArrow>
			<Menu.Target>
				<Group gap="sm" className="cursor-pointer">
					<MainLayoutHeaderUserInfo
						userName={userName}
						userType={type}
						isLoading={isLoading || !type}
					/>
					<MainLayoutHeaderUserMenuAvatar
						companyLogo={data?.companyLogo}
						apiLoading={isLoading || !type}
					/>
				</Group>
			</Menu.Target>
			<Menu.Dropdown>
				<Menu.Item onClick={() => goToSystem()}>
					{t('to_the_system')}
				</Menu.Item>
				<Menu.Item onClick={() => logout()}>{t('logout')}</Menu.Item>
			</Menu.Dropdown>
		</Menu>
	);
};

export default MainLayoutHeaderUserMenu;
