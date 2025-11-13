import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessCreateQuestionBuilder = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	//TODO : to be removed
	return true;
};
