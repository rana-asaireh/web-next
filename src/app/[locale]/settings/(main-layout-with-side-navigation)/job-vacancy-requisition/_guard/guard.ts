import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {JOB_VACANCY_REQUISITION_PERMISSIONS} from '@settings/_lib/permissions/settings.job_vacancy_requisition.permissions';

export const isAllowedToAccessJobVacancyRequisition = ({
	user
}: {
	user: IUserFullData;
}): boolean => {
	const {permissions} = user || {};

	return hasPermissions({
		userPermissions: permissions,
		requiredPermissions:
			JOB_VACANCY_REQUISITION_PERMISSIONS.canViewJobVacancySettings()
				.requiredPermissions as string[]
	});
};
