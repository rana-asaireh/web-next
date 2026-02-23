import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '../models/user-data.interface';

export const USER_JOBSEEKER_PERMISSIONS = {
	canViewJobseekerProfilePage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerJobsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerSettingsPage: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.JOBSEEKER]
	}),
	canViewJobseekerAllCoursesPage: ({user: _user}: {user: IUserFullData}): IKbProtectedItem => ({
		//TODO: Uncomment the below code and remove isVisible: false once the permissions are set for jobseeker courses page
		// isVisible:
		// 	isJobSeeker({userType: user.type}) &&
		// 	hasPermissions({userPermissions: user.permissions, requiredPermissions: ['view_jobseeker_courses_page']})
		isVisible: false
	}),
	canViewJobseekerCourseDetailsPage: ({user: _user}: {user: IUserFullData}): IKbProtectedItem => ({
		//TODO: Uncomment the below code and remove isVisible: true once the permissions are set for jobseeker courses page
		// isVisible:
		// 	isJobSeeker({userType: user.type}) &&
		// 	hasPermissions({userPermissions: user.permissions, requiredPermissions: ['view_jobseeker_courses_page']})
		isVisible: false
	}),
	canViewJobseekerMyCoursesPage: ({user: _user}: {user: IUserFullData}): IKbProtectedItem => ({
		//TODO: Uncomment the below code and remove isVisible: false once the permissions are set for jobseeker courses page
		// isVisible:
		// 	isJobSeeker({userType: user.type}) &&
		// 	hasPermissions({userPermissions: user.permissions, requiredPermissions: ['view_jobseeker_courses_page']})
		isVisible: false
	})
};
