import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const AUDIT_LOG_PERMISSIONS = {
	canViewAuditLogListPage: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.SUPER_ADMIN,
				USER_PERMISSIONS.AUDIT_LOG_LIST
			],
			isVisible: true,
			requiredRoles: [],
			allowedUserTypes: []
		};
	}
};
