import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {isEmployerUser} from '@users/_lib/utils/user-type';

export const CAREER_FAIR_EVENTS_PERMISSIONS = {
	canViewCareerFairEventsPage: ({
		user,
		websiteSettings
	}: {
		user: IUserFullData;
		websiteSettings?: IWebsiteSettings;
	}): IKbProtectedItem => {
		const {permissions} = user || {};

		return {
			isVisible:
				!!websiteSettings?.career_fair_enabled &&
				((!isEmployerUser({user}) &&
					hasPermissions({
						requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_LIST],
						userPermissions: permissions
					})) ||
					(isEmployerUser({user}) &&
						hasPermissions({
							requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_FEATURE_ENABLED],
							userPermissions: permissions
						}) &&
						hasPermissions({
							requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_LIST],
							userPermissions: permissions
						})))
		};
	},
	canCreateCareerFairEvents: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_CREATE]
		};
	},
	canUpdateCareerFairEvents: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_UPDATE]
		};
	},
	canDeleteCareerFairEvents: (): IKbProtectedItem => {
		return {
			requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_DELETE]
		};
	},
	canShowCareerFairEventsDetails: (): IKbProtectedItem => ({
		requiredPermissions: [USER_PERMISSIONS.CAREER_FAIR_EVENTS_DETAILS]
	})
};
