import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access courses list based on user details.
 * @param {object} user - The user detail.
 * @returns {boolean} - Returns true if the user is allowed to access courses list page.
 */

export const isAllowedToAccessCoursesList = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	return !!COURSES_PERMISSIONS.canViewCoursesListPage({user, websiteSettings}).isVisible;
};
