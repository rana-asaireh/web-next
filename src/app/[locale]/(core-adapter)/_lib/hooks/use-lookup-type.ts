import {USER_TYPE} from '@users/_lib/models/user.enum';
import {UserType} from '@users/_lib/models/user.type';
import {useCurrentUser} from '@/providers/current-user-provider';

const useUserLookupType = (): {lookupType: UserType} => {
	const {user} = useCurrentUser();

	const userType = user?.type || USER_TYPE.ADMIN;
	const lookupType = userType;

	return {
		lookupType
	};
};
export default useUserLookupType;
