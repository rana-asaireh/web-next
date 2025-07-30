'use client';

import React, {ReactNode} from 'react';
import {Group, Menu} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {logout} from '@auth/_lib/utils/authorization-managment';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IEmployer} from '@users/_lib/models/employer-profile.interface';
import {API_LINKS} from '@auth/_lib/constants/apis';
import {ROUTES} from '@auth/_lib/constants/constants';
import MainLayoutHeaderUserInfo from './main-layout-header-user-info';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import MainLayoutHeaderUserMenuAvatar from './main-layout-header-user-menu-avatar';
import {useCurrentUser} from '@/providers/current-user-provider';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const MainLayoutHeaderUserMenu = (): ReactNode => {
	const t = useTranslations('employer');
	const {user: userData} = useCurrentUser();
	const {isAllowedUserTypeToPerformAction} = useLoggedInUserPermissions();
	const {fullName, type, translations} = userData || {};
	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: translations
	});
	const userName = companyName || fullName || '';
	const {data, isLoading} = useKbFetch<IEmployer>({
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
