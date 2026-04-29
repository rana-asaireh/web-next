import {COURSES_ROUTES} from '@jobs/_lib/constants/routes.constants';
import {IGuards} from '@auth/_lib/models/guard.interface';
import {isAllowedToAccessCoursesCreatePage} from '@jobs/(base-layout)/courses/create/_guards/guard';
import {isAllowedToAccessCoursesUpdatePage} from '@jobs/(base-layout)/courses/update/[id]/_guards/guard';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {appendScreenVisibilityCheckToGuards} from '@auth/_lib/utils/guard-utils';
import {isAllowedToAccessCoursesList} from '@jobs/(main-layout-with-side-navigation)/courses/_guards/guard';
import {PUBLIC_ROUTES} from '@public-module/_lib/constants/routes.constants';

export const JOBS_GUARDS: IGuards = appendScreenVisibilityCheckToGuards({
	guards: {
		[COURSES_ROUTES.CREATE]: (user, websiteSettings) => isAllowedToAccessCoursesCreatePage({user, websiteSettings}),
		[COURSES_ROUTES.UPDATE()]: (user, websiteSettings) =>
			isAllowedToAccessCoursesUpdatePage({user, websiteSettings}),
		[COURSES_ROUTES.LIST]: (user, websiteSettings) => isAllowedToAccessCoursesList({user, websiteSettings}),
		[PUBLIC_ROUTES.JOBS]: () => true
	},
	screenKey: SCREEN_KEYS.JOB
});
