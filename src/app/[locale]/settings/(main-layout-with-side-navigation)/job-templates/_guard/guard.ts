import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@users/_lib/constants/user.job-templete.permissions';

export const isAllowedToAccessJobTemplatePage = ({user}: {user: IUserFullData}): boolean => {
	const {requiredPermissions = []} = USER_JOB_TEMPLATE_PERMISSIONS.canViewJobTemplatesPage();

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
