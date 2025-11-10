import {IUserFullData} from '@users/_lib/models/user-data.interface';

export const isAllowedToAccessJobVacancyRequisition = ({
	user: _user
}: {
	user: IUserFullData;
}): boolean => {
	//TODO : to be removed
	return true;
};
