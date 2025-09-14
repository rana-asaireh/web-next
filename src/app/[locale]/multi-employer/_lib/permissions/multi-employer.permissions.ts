import {isSiteMangerSystem} from '@users/_lib/utils/user-type';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const MULTI_EMPLOYER_PERMISSIONS = {
	IS_VIEW_MULTI_EMPLOYER_COMPANY_PAGE: ({
		user
	}: {
		user: IUserLoginData;
	}): boolean => {
		const {permissions} = user || {};

		return !!(
			isSiteMangerSystem({user}) &&
			hasPermissions({
				requiredPermissions: [
					USER_PERMISSIONS.EMPLOYERS_LIST,
					USER_PERMISSIONS.EMPLOYERS_JOBS_LIST
				],
				userPermissions: permissions
			})
		);
	}
};
