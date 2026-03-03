import {IGuards} from '@auth/_lib/models/guard.interface';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {isAllowedToAccessJobSeekerAllCourses} from '@users/jobseeker/(main-layout-with-side-navigation)/courses/all-courses/_guards/guard';
import {isAllowedToAccessJobSeekerCourseDetails} from '@users/jobseeker/(main-layout-with-side-navigation)/courses/[id]/_guards/guard';

export const USERS_GUARD: IGuards = {
	[JOBSEEKER_ROUTES.ALL_COURSES]: (user) => isAllowedToAccessJobSeekerAllCourses({user}),
	[JOBSEEKER_ROUTES.COURSE_DETAILS]: (user) => isAllowedToAccessJobSeekerCourseDetails({user})
};
