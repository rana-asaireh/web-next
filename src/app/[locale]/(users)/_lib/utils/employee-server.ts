import {USER_TYPE} from '../models/user.enum';

export const isEmployee = ({userType}: {userType: string}): boolean => {
	return userType === USER_TYPE.EMPLOYEE;
};
