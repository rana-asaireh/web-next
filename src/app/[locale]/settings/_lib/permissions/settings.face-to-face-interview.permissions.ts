import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS = {
	canViewFaceToFaceInterviewList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_LIST
			]
		};
	},
	canViewFaceToFaceInterviewCreate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_CREATE
			]
		};
	},
	canViewFaceToFaceInterviewUpdate: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_UPDATE
			]
		};
	},
	canViewFaceToFaceInterviewDelete: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.FACE_TO_FACE_INTERVIEW_EXTRA_FIELDS_DELETE
			]
		};
	}
};
