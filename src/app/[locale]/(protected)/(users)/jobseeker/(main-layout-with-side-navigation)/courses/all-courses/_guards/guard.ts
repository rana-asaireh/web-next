import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';

export const isAllowedToAccessJobSeekerAllCourses = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible = false} = USER_JOBSEEKER_PERMISSIONS.canViewJobseekerAllCoursesPage({
		user,
		websiteSettings
	});

	return isVisible;
};
