import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {COMPANIES_ROUTES, COURSES_ROUTES} from '@graduates/_lib/constants/routes.constants';
import {isAllowedToAccessCompaniesList} from '@settings/(main-layout-with-side-navigation)/company/_guards/guards';
import {isAllowedToAccessCoursesList} from '@settings/(main-layout-with-side-navigation)/courses/_guards/guards';

export const GRADUATES_GUARDS: IGuards = {
	[COMPANIES_ROUTES.COMPANY_LIST]: (user: IUserFullData) => isAllowedToAccessCompaniesList({user}),
	[COURSES_ROUTES.COURSE_LIST]: (user: IUserFullData) => isAllowedToAccessCoursesList({user})
};
