import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const COMPANIES_PERMISSIONS = {
	canViewCompaniesList: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const {permissions: userPermissions} = user || {};

		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.COMPANIES_LIST],
				userPermissions
			}),
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_LIST]
		};
	},
	canCreateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_CREATE]
		};
	},
	canUpdateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_UPDATE]
		};
	},
	canDeleteCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COMPANIES_DELETE]
		};
	}
};
