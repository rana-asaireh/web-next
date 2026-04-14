import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const JOB_POST_EXTRA_FIELDS_PERMISSIONS = {
	canViewJobPostExtraFieldsList: (): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST];

		return {
			requiredPermissions
		};
	},
	canViewJobPostExtraFieldsCreate: (): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_CREATE];

		return {
			requiredPermissions
		};
	},
	canViewJobPostExtraFieldsUpdate: (): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_UPDATE];

		return {
			requiredPermissions
		};
	},
	canViewJobPostExtraFieldsDelete: (): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_DELETE];

		return {
			requiredPermissions
		};
	}
};
