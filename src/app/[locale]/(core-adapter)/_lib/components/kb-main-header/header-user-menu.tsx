'use client';

import React, {ReactNode} from 'react';
import {Group, Menu, MenuDropdown, MenuItem, MenuTarget} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {logout} from '@auth/_lib/utils/authorization-managment';
import HeaderUserInfo from './header-user-info';
import {useCurrentUser} from '@/providers/current-user-provider';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {getDefaultRoute} from '@auth/_lib/guards';
import {useRouter} from 'next/navigation';
import {getUserRoleType} from '@core-adapter/_lib/utils/header';

const HeaderUserMenu = (): ReactNode => {
	const t = useTranslations('employer');
	const {user, loading} = useCurrentUser();
	const router = useRouter();
	const locale = useLocale();
	const {full_name, roles, type, profile_picture} = user || {};
	const goToSystem = () => {
		if (type) {
			router.push(getRouteWithLocale({route: getDefaultRoute({type})}));
		}
	};
	const userType = getUserRoleType({
		roles,
		userType: type,
		t,
		locale
	});

	return (
		<Menu width="target">
			<MenuTarget>
				<Group gap="md" className="cursor-pointer">
					<HeaderUserInfo
						userName={full_name || ''}
						userType={userType}
						isLoading={loading}
					/>
					<HeaderUserMenuAvatar
						companyLogo={profile_picture}
						apiLoading={loading}
					/>
				</Group>
			</MenuTarget>
			<MenuDropdown>
				<MenuItem onClick={() => goToSystem()}>
					{t('to_the_system')}
				</MenuItem>
				<MenuItem onClick={() => logout()}>{t('logout')}</MenuItem>
			</MenuDropdown>
		</Menu>
	);
};

export default HeaderUserMenu;
