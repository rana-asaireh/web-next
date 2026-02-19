import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {GRADUATE_SEARCH_PERMISSIONS} from '@graduates/_lib/permissions/graduate-search.permissions';

export const isAllowedToAccessGraduateSearch = ({user}: {user: IUserFullData}): boolean => {
	const {isVisible} = GRADUATE_SEARCH_PERMISSIONS.canViewGraduateSearchPage({
		user
	});

	return !!isVisible;
};
