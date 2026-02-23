import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';

export const GRADUATE_SEARCH_PERMISSIONS = {
	canViewGraduateSearchPage: (): IKbProtectedItem => {
		return {
			allowedUserTypes: [USER_TYPE.ADMIN, USER_TYPE.COMPANY]
		};
	}
};
