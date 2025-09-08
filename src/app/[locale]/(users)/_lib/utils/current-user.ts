import {IAdminUserData} from '../models/user-data.interface';

export const isEmployerSystem = ({user}: {user: IAdminUserData}): boolean => {
	const {multi_employer_enabled} = user;

	return multi_employer_enabled && isEmployerUser({user});
};

export const isEmployerUser = ({user}: {user: IAdminUserData}): boolean => {
	const {employer_info, employer} = user;

	return !!employer_info || !!employer;
};
