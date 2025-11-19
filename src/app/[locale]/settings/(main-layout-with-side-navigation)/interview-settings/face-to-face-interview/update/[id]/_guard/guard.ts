import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '@settings/_lib/permissions/settings.face-to-face-interview.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessFaceToFaceInterviewUpdate = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {requiredPermissions = []} =
		INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewUpdate();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
