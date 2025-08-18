'use client';

import React, {ReactNode} from 'react';
import {Group, Menu} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {logout} from '@auth/_lib/utils/authorization-managment';
import HeaderUserInfo from './header-user-info';
import {useCurrentUser} from '@/providers/current-user-provider';
import HeaderUserMenuAvatar from './header-user-menu-avatar';
import {getRouteWithLocale} from '../../utils/general';
import {getDefaultRoute} from '@auth/_lib/guards';
import {useRouter} from 'next/navigation';

const HeaderUserMenu = (): ReactNode => {
	const t = useTranslations('employer');
	const {user, loading} = useCurrentUser();
	const router = useRouter();
	const {full_name, roles, type, profile_picture} = user || {};
	const goToSystem = () => {
		if (type) {
			router.push(getRouteWithLocale({route: getDefaultRoute({type})}));
		}
	};

	return (
		<Menu width="target">
			<Menu.Target>
				<Group gap="md" className="cursor-pointer">
					<HeaderUserInfo
						userName={full_name || ''}
						roles={roles}
						userType={type}
						isLoading={loading}
					/>
					<HeaderUserMenuAvatar
						companyLogo={profile_picture}
						apiLoading={loading}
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

export default HeaderUserMenu;
