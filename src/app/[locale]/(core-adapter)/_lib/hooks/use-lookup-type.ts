import {USER_TYPE} from '@users/_lib/models/user.enum';
import {UserType} from '@users/_lib/models/user.type';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const useUserLookupType = (): {lookupType: UserType} => {
	const {userLightData} = useCurrentUserContext();

	const userType = userLightData?.type || USER_TYPE.JOBSEEKER;
	const lookupType = userType;

	return {
		lookupType
	};
};
export default useUserLookupType;
