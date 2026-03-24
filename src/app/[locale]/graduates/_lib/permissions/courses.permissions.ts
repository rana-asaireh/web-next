import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {FIXED_ROLES_KEYS} from '@users/_lib/constants/user-roles.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions, hasRoles} from '@users/_lib/utils/user-permissions';

export const COURSES_PERMISSIONS = {
	canViewCoursesListPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.COURSES_SCREEN}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.COURSES_LIST],
					userPermissions: user?.permissions
				})
		};
	},
	canViewCreateCoursePage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.COURSES_SCREEN}) &&
				hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.COURSES_CREATE],
					userPermissions: user?.permissions || []
				})
		};
	},
	canViewUpdateCoursePage: ({
		user,
		websiteSettings
	}: {
		user?: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	} = {}): IKbProtectedItem => {
		const {screen_visibility} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({screenVisibility: screen_visibility, key: SCREEN_KEYS.COURSES_SCREEN}) &&
				(hasPermissions({
					requiredPermissions: [USER_PERMISSIONS.COURSES_UPDATE],
					userPermissions: user?.permissions || []
				}) ||
					hasRoles({userRoles: user?.roles || [], requiredRoles: [FIXED_ROLES_KEYS.RECRUITER.key]})),
			requiredPermissions: [USER_PERMISSIONS.COURSES_UPDATE]
		};
	},
	canDeleteCourse: ({user}: {user?: IUserFullData} = {}): IKbProtectedItem => {
		return {
			isVisible: hasPermissions({
				requiredPermissions: [USER_PERMISSIONS.COURSES_DELETE],
				userPermissions: user?.permissions || []
			}),
			requiredPermissions: [USER_PERMISSIONS.COURSES_DELETE]
		};
	}
};
