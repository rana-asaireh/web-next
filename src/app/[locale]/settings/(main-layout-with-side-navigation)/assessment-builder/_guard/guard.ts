import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.assessment-builder.permissions';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

export const isAllowedToAccessAssessmentBuilderList = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {requiredPermissions = []} =
		SETTINGS_ASSESSMENT_BUILDER_PERMISSIONS.canViewAssessmentBuilderList();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
