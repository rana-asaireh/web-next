import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
// import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const COURSES_PERMISSIONS = {
	canViewCoursesListPage: (): IKbProtectedItem => ({
		requiredPermissions: []
	}),
	canCreateCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: []
	}),
	canUpdateCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: []
	}),
	canDeleteCoursePage: (): IKbProtectedItem => ({
		requiredPermissions: []
	})
};
