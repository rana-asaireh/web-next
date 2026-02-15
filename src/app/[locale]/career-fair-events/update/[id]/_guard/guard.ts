import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {CAREER_FAIR_EVENTS_PERMISSIONS} from '@career/_lib/permissions/career-fair-events.permissions';

export const isAllowedToAccessCareerFairEventsUpdate = ({user}: {user: IUserFullData}): boolean => {
	const requiredPermissions = CAREER_FAIR_EVENTS_PERMISSIONS.canUpdateCareerFairEvents().requiredPermissions || [];

	return hasPermissions({
		requiredPermissions,
		userPermissions: user.permissions
	});
};
