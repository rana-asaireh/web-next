import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const COURSES_PERMISSIONS = {
	canViewCoursesListPage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.COURSES_LIST]
	}),
	canCreateCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.COURSES_CREATE]
	}),
	canUpdateCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.COURSES_UPDATE]
	}),
	canDeleteCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.COURSES_DELETE]
	})
};
