import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessUpdateQuestionBuilder = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {requiredPermissions = []} =
		QUESTIONS_BUILDER_PERMISSIONS.canUpdateQuestionsBuilder();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
