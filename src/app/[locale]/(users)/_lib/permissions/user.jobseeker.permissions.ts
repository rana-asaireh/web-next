import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const USER_JOBSEEKER_PERMISSIONS = {
	canViewJobseekerProfilePage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerJobsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerSettingsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	})
};
