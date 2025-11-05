import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_ROUTING_DOCS_PERMISSIONS = {
	canViewRoutingDocsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.ROUTING_DOC_LIST,
			USER_PERMISSIONS.ROUTING_DOC_CREATE,
			USER_PERMISSIONS.ROUTING_DOC_DELETE,
			USER_PERMISSIONS.ROUTING_DOC_UPDATE
		]
	}),
	canCreateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_CREATE]
	}),
	canUpdateRoutingDocsSettings: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_UPDATE]
	}),
	canDeleteRoutingDocsSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.ROUTING_DOC_DELETE]
	})
};
