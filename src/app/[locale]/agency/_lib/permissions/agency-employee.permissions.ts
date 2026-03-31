import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const AGENCY_EMPLOYEE_PERMISSIONS = {
	canCreateEmployee: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.AGENCY_EMPLOYEE_CREATE]
	}),
	canDeleteRestoreEmployee: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.AGENCY_EMPLOYEE_DELETE]
	}),
	canUpdateEmployee: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.AGENCY_EMPLOYEE_UPDATE]
	})
};
