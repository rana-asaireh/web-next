'use client';

import React, {ReactNode} from 'react';
import {Group, Menu} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {logout} from '@auth/_lib/utils/authorization-managment';
import {ROUTES} from '@auth/_lib/constants/constants';
import MainLayoutHeaderUserInfo from './main-layout-header-user-info';
import MainLayoutHeaderUserMenuAvatar from './main-layout-header-user-menu-avatar';
import {useCurrentUser} from '@/providers/current-user-provider';

const MainLayoutHeaderUserMenu = (): ReactNode => {
	const t = useTranslations('employer');
	const {user: userData} = useCurrentUser();
	// const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const {full_name, type, profile_picture} = userData || {};
	// const {getTranslatedCompanyName} = useCompanyData();
	const companyName = full_name;
	const userName = companyName || full_name || '';
	// const {data, isLoading} = useKbFetch<IEmployer>({
	// 	url: API_LINKS.EMPLOYER_PROFILE,
	// 	shouldHitApi: isAllowedUserTypeToPerformAction({
	// 		userTypes: [ USER_TYPE.EMPLOYEE]
	// 	})
	// });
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
						isLoading={!type}
					/>
					<MainLayoutHeaderUserMenuAvatar
						companyLogo={profile_picture}
						apiLoading={!type}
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
