import {UserType} from '@users/_lib/models/user.type';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {IRole} from '@users/_lib/models/user-data.interface';
import {ITranslations} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';

//SETUP:: Implement your own user types

/**
 * Utility methods to check the user's type.
 *
 * These methods are commonly used in route guards and components or pages
 * to conditionally render content or restrict access based on user type.
 */

/**
 * Checks if the user is an admin.
 * @param userType - The type of the user.
 * @returns boolean if the user is an admin
 */
export const isAdmin = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return userType === USER_TYPE.ADMIN;
};

export const isJobSeeker = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return userType === USER_TYPE.JOBSEEKER;
};

export const getUserRoleType = ({
	roles,
	userType,
	locale,
	t
}: {
	roles?: {name: string; translations: ITranslations}[] | IRole[];
	userType?: string;
	locale: string;
	t: ITranslateFunction;
}): string => {
	return roles?.length
		? (roles as IRole[])
			.map((role: IRole) =>
				getFieldTranslation({locale, field: role})
			)
			.join(', ')
		: t(userType?.toLowerCase() || '');
};
