import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessJobSeekerAllCourses} from '../(main-layout-with-side-navigation)/courses/all-courses/_guards/guard';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';

export const JOBSEEKER_GUARDS: IGuards = {
	[JOBSEEKER_ROUTES.ALL_COURSES]: (user: IUserFullData) => isAllowedToAccessJobSeekerAllCourses({user})
};
