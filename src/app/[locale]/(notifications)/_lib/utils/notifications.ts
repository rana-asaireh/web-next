import {isAdmin} from '@users/_lib/utils/user-type';
import {UserType} from '@users/_lib/models/user.type';

export const canShowNotificationComponent = ({
	userType
}: {
	userType: UserType | undefined;
}): boolean => {
	return !!(userType && isAdmin({userType}));
};
