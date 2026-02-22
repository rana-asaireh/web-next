import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const COMPANIES_PERMISSIONS = {
	canViewCompaniesList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CLIENTS_LIST]
		};
	},
	canCreateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CLIENTS_CREATE]
		};
	},
	canUpdateCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CLIENTS_UPDATE]
		};
	},
	canDeleteCompany: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CLIENTS_DELETE]
		};
	}
};
