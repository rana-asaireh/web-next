import {useState} from 'react';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {getCurrentUser} from '@users/_lib/utils/users-management';

const useUserData = (): {
	userData: IUserLoginData | undefined;
	fetchUserData: () => void;
} => {
	const [userData, setUserData] = useState<IUserLoginData | undefined>(
		undefined
	);

	const fetchUserData = async () => {
		const data = (await getCurrentUser()) as IUserLoginData;
		setUserData(data);
	};

	return {
		userData,
		fetchUserData
	};
};

export default useUserData;
