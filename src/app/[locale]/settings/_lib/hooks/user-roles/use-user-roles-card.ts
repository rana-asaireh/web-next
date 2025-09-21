'use client';

import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IUserRolesItemGetModel} from '../../models/user-roles.interface';

interface IUseUserRolesCardResult {
	localizedName: string;
	headerBg: string;
	iconBg: string;
}

export function useUserRolesCard(
	role: IUserRolesItemGetModel
): IUseUserRolesCardResult {
	const locale = useLocale();

	const localizedName = getFieldTranslation({
		field: role,
		locale: locale,
		translationKey: 'name'
	});

	const isFixed = !!role.fixed;
	const headerBg = isFixed ? 'primary.0' : '';
	const iconBg = isFixed ? 'primary.1' : 'primary.0';

	return {localizedName, headerBg, iconBg};
}
