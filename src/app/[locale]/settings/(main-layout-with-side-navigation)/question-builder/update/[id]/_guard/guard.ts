import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';

export const isAllowedToAccessUpdateQuestionBuilder = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	if (!user || !user?.permissions) return false;

	return QUESTIONS_BUILDER_PERMISSIONS.canUpdateQuestionsBuilder({user})
		.isVisible!;
};
