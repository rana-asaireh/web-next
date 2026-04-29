import {USER_TYPE} from '@users/_lib/models/user.enum';
import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';

export const USER_AGENCY_PERMISSIONS = {
	canViewAgencyTab: (): IKbProtectedItem => ({
		allowedUserTypes: [USER_TYPE.AGENCY]
	})
};
