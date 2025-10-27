import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_INVIEWS_PERMISSIONS = {
	canViewInviewTargetProfiles: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_LIST]
	}),
	canAddInviewTargetProfiles: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_CREATE]
	}),
	canEditInviewTargetProfiles: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_UPDATE]
	}),
	canDeleteInviewTargetProfiles: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INVIEWS_TARGETED_PROFILE_DELETE]
	})
};
