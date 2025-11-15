import {JOB_POST_EXTRA_FIELDS_PERMISSIONS} from '@settings/_lib/permissions/settings.job-post-extra-fields.permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessUpdateJobExtraFields = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	return Boolean(
		JOB_POST_EXTRA_FIELDS_PERMISSIONS.canViewJobPostExtraFieldsUpdate({
			user
		}).isVisible
	);
};
