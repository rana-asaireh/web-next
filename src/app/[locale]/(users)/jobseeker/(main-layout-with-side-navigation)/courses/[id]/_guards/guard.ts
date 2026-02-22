import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_JOBSEEKER_PERMISSIONS} from '@users/_lib/permissions/user.jobseeker.permissions';

export const isAllowedToAccessJobSeekerCourseDetails = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible = false} = USER_JOBSEEKER_PERMISSIONS.canViewJobseekerCourseDetailsPage({user});

	return isVisible;
};
