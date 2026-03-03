import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';

export const isAllowedToAccessJobSeekerCourseDetails = ({
	user,
	websiteSettings
}: {
	user: IUserFullData;
	websiteSettings?: IWebsiteSettings;
}): boolean => {
	const {isVisible = false} = USER_JOBSEEKER_PERMISSIONS.canViewJobseekerCourseDetailsPage({user, websiteSettings});

	return isVisible;
};
