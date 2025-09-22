import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Role} from '../models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getUserRoles = ({
	roles,
	userType,
	locale,
	t
}: {
	roles: Role[];
	userType?: string;
	locale: string;
	t: ITranslateFunction;
}): string => {
	return roles?.length
		? (roles as Role[])
			.map((role: Role) => {
				const translation = getFieldTranslation({
					locale,
					field: role
				});

				return translation;
			})
			.join(`${t('comma')} `)
		: t(userType?.toLowerCase() || '');
};

export const getUserFixedRolesNames = ({roles}: {roles: Role[]}): string[] => {
	return roles?.length
		? roles
			.filter((role: Role) => role.fixed)
			.map(({name}: Role) => name.toLocaleLowerCase())
		: [];
};
