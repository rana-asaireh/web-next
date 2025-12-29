import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';

export const isAllowedToAccessCreateQuestionBuilder = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;
	const {requiredPermissions = []} =
		QUESTIONS_BUILDER_PERMISSIONS.canCreateQuestionsBuilder();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
