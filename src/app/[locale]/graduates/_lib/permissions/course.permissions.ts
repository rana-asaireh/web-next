import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const COURSES_PERMISSIONS = {
	canViewCoursesList: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_LIST]
		};
	},
	canCreateCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_CREATE]
		};
	},
	canUpdateCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_UPDATE]
		};
	},
	canDeleteCourse: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.COURSES_DELETE]
		};
	}
};
