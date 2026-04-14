import {COURSES_PERMISSIONS} from '@graduates/_lib/permissions/courses.permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessCoursesCreatePage = ({
	user,
	websiteSettings
}: {
	user?: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	if (!user || !websiteSettings) return false;
	const {isVisible = false} = COURSES_PERMISSIONS.canViewCreateCoursePage({user, websiteSettings});

	return isVisible;
};
