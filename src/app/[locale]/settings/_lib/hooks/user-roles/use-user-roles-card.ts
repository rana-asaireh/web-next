'use client';

import {useLocale} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {
	IUserRolesItemGetModel,
	IUseUserRolesCardResult
} from '@settings/_lib/models/user-roles.interface';

export const useUserRolesCard = (
	role: IUserRolesItemGetModel
): IUseUserRolesCardResult => {
	const locale = useLocale();

	const localizedName = getFieldTranslation({
		field: role,
		locale: locale,
		translationKey: 'name'
	});

	const isFixed = !!role.fixed;
	const headerBg = isFixed ? 'primary.1' : '';

	return {localizedName, headerBg};
};
