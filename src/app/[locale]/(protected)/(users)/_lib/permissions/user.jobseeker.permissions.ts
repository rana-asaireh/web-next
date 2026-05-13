import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '../models/user-data.interface';
import {isScreenVisible} from '@system-admin/_lib/utils/screen-visibility';
import {SCREEN_KEYS} from '@system-admin/_lib/constants/screen-visibility';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isJobSeeker} from '@users/_lib/utils/user-type';

export const USER_JOBSEEKER_PERMISSIONS = {
	canViewJobseekerProfilePage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility = {}} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({
					screenVisibility: screen_visibility,
					key: SCREEN_KEYS.MY_PROFILE
				}) && isJobSeeker({userType: user.type})
		};
	},
	canViewJobseekerJobsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility = {}} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({
					screenVisibility: screen_visibility,
					key: SCREEN_KEYS.JOB_SCREEN
				}) && isJobSeeker({userType: user.type})
		};
	},
	canViewJobseekerSettingsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerAllCoursesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility = {}} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({
					screenVisibility: screen_visibility,
					key: SCREEN_KEYS.COURSES_SCREEN
				}) && isJobSeeker({userType: user.type})
		};
	},
	canViewJobseekerCourseDetailsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility = {}} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({
					screenVisibility: screen_visibility,
					key: SCREEN_KEYS.COURSES_SCREEN
				}) && isJobSeeker({userType: user.type})
		};
	},
	canViewJobseekerMyCoursesPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {screen_visibility = {}} = websiteSettings || {};

		return {
			isVisible:
				isScreenVisible({
					screenVisibility: screen_visibility,
					key: SCREEN_KEYS.COURSES_SCREEN
				}) && isJobSeeker({userType: user.type})
		};
	}
};
