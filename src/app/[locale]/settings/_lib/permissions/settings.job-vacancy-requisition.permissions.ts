import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const JOB_VACANCY_REQUISITION_PERMISSIONS = {
	canViewJobVacancySettings: (): IKbProtectedItem => {
		return {
			requiredPermissions: [
				USER_PERMISSIONS.JOB_VACANCY_REQUISITIONS_UPDATE
			]
		};
	}
};
