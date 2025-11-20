import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS} from '@settings/_lib/permissions/settings.face-to-face-interview.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessFaceToFaceInterviewCreate = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {requiredPermissions = []} =
		INTERVIEW_SETTINGS_FACE_TO_FACE_INTERVIEW_PERMISSIONS.canViewFaceToFaceInterviewCreate();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
