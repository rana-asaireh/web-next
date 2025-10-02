import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const SETTINGS_INTERVIEWS_PERMISSIONS = {
	canViewInterviewSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST,
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	}),
	canViewInterviewFieldSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.INTERVIEW_EXTRA_FIELDS_LIST]
	}),
	canViewInterviewFaceToFaceSettingsPage: (): IKbProtectedItem => ({
		requiredPermissions: [
			USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
		]
	})
};
