import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const INTERVIEW_SETTINGS_CUSTOMIZING_FIELDS_PERMISSIONS = {
	canViewInterviewSettingsCustomizingFieldsList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
			]
		};
	},
	canViewInterviewSettingsCreateCustomizingField: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_CREATE
			]
		};
	},
	canViewInterviewSettingsUpdateCustomizingField: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_UPDATE
			]
		};
	},
	canViewInterviewSettingsDeleteCustomizingField: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_DELETE
			]
		};
	}
};
