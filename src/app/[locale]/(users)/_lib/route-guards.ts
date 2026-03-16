import {IGuards} from '@auth/_lib/models/guard.interface';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {isAllowedToAccessJobSeekerAllCourses} from '@users/jobseeker/(main-layout-with-side-navigation)/courses/all-courses/_guards/guard';

export const USERS_GUARD: IGuards = {
	[JOBSEEKER_ROUTES.ALL_COURSES]: (user, websiteSettings) =>
		isAllowedToAccessJobSeekerAllCourses({user, websiteSettings})
};
