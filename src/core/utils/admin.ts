import {USER_TYPE} from '@core/constants/general';
import {UserType} from '@users/_lib/models/user.type';

export const isAdmin = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return userType === USER_TYPE.ADMIN;
};
