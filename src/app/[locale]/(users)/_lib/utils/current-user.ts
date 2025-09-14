import {IAdminUserData, IUserFullData} from '../models/user-data.interface';

export const isEmployerSystem = ({user}: {user: IUserFullData}): boolean => {
	const {multi_employer_enabled} = user as IAdminUserData;

	return multi_employer_enabled && isEmployerUser({user});
};

export const isEmployerUser = ({user}: {user: IUserFullData}): boolean => {
	const {employer_info, employer} = user;

	return !!employer_info || !!employer;
};
