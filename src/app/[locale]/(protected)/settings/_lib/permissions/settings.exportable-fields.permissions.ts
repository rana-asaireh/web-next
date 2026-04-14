import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_EXPORTABLE_FIELDS_PERMISSIONS = {
	canUpdateExportableFieldsSettings: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.EXPORTABLE_FIELDS_UPDATE]
		};
	}
};
