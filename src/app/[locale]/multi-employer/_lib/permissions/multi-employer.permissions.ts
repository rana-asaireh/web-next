import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {isSiteMangerSystem} from '@users/_lib/utils/user-type';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const MULTI_EMPLOYER_PERMISSIONS = {
	canViewMultiEmployerCompanyPage: ({
		user
	}: {
		user: IUserFullData;
	}): IKbProtectedItem => {
		const {permissions} = user || {};

		return {
			isVisible: !!(
				isSiteMangerSystem({user}) &&
				hasPermissions({
					requiredPermissions: [
						USER_PERMISSIONS.EMPLOYERS_LIST,
						USER_PERMISSIONS.EMPLOYERS_JOBS_LIST
					],
					userPermissions: permissions
				})
			)
		};
	}
};
