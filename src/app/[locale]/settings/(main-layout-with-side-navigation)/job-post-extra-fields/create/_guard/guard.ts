import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';

export const isAllowedToAccessCreateJobExtraFields = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return Boolean(
		JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsCreate({
			user
		}).isVisible
	);
};
