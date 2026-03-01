import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_JOB_TEMPLATE_PERMISSIONS} from '@users/_lib/constants/user.job-templete.permissions';

export const isAllowedToAccessJobTemplatePage = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible = false} = USER_JOB_TEMPLATE_PERMISSIONS.canViewJobTemplatesPage({user});

	return isVisible;
};
