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
		? (roles as Role[])
			.map((role: Role) => {
				const translation = getFieldTranslation({
					locale,
					field: role
				});

				return translation;
			})
			.join(', ')
		: t(userType?.toLowerCase() || '');
};

export const getUserFixedRolesNames = ({roles}: {roles: IRole[]}): string[] => {
	return roles?.length
		? roles
			.filter((role: IRole) => role.fixed)
			.map(({name}: IRole) => name.toLocaleLowerCase())
		: [];
};
