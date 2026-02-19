import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasSuperAdminPermission} from '@users/_lib/utils/user-permissions';

export const GRADUATE_SEARCH_PERMISSIONS = {
	canViewGraduateSearchPage: ({user}: {user: IUserFullData}): IKbProtectedItem => {
		const userPermissions = user.permissions;

		return {
			isVisible: hasSuperAdminPermission({userPermissions})
		};
	}
};
