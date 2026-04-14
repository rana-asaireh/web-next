import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_ORGANIZATIONS_PERMISSIONS = {
	canViewOrganizationSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_LIST]
	}),
	canCreateOrganization: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_CREATE]
	}),
	canUpdateOrganization: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_UPDATE]
	}),
	canDeleteOrganization: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ORG_STRUCTURE_DELETE]
	})
};
