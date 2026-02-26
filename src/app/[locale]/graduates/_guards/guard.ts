import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {GRADUATE_SEARCH_PERMISSIONS} from '@graduates/_lib/permissions/graduate-search.permissions';
import {isAllowedUserTypeToPerformActions} from '@users/_lib/utils/user-type';

export const isAllowedToAccessGraduateSearchPage = ({user}: {user: IUserFullData}): boolean => {
	const {allowedUserTypes} = GRADUATE_SEARCH_PERMISSIONS.canViewGraduateSearchPage();

	return isAllowedUserTypeToPerformActions({
		userType: user.type,
		userTypes: allowedUserTypes || []
	});
};
