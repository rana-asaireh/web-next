import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IRole} from '../models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getUserRoles = ({
	roles,
	userType,
	locale,
	t
}: {
	roles: IRole[];
	userType?: string;
	locale: string;
	t: ITranslateFunction;
}): string => {
	return roles?.length
		? (roles as IRole[])
			.map((role: IRole) =>
				decodeURIComponent(
					escape(getFieldTranslation({locale, field: role}))
				)
			)
			.join(', ')
		: t(userType?.toLowerCase() || '');
};

export const getUserFixedRolesNames = ({roles}: {roles: Role[]}): string[] => {
	return roles?.length
		? roles
			.filter((role: Role) => role.fixed)
			.map(({name}: Role) => name.toLocaleLowerCase())
		: [];
};
