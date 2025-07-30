import {isEmployee} from '@users/_lib/utils/user-type';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {UserType} from '@users/_lib/models/user.type';
import {useCurrentUser} from '@/providers/current-user-provider';

const useUserLookupType = (): {lookupType: UserType} => {
	const {user} = useCurrentUser();

	// If the user type is EMPLOYEE, we return EMPLOYER as the lookup type.
	// Otherwise, we return the user's type or default to EMPLOYER.

	const userType = user?.type || USER_TYPE.EMPLOYER;
	const lookupType = isEmployee({userType}) ? USER_TYPE.EMPLOYER : userType;

	return {
		lookupType
	};
};
export default useUserLookupType;
