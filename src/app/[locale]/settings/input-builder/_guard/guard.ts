import {IUserFullData} from '@users/_lib/models/user-data.interface';

//TODO : to be removed
export const isAllowedToAccessInputBuilder = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	return true;
};
