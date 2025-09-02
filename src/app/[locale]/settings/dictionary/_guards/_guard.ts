import {USER_PERMISSIONS} from '@/app/[locale]/(users)/_lib/constants/user-permissions.constant';
import {hasPermissions} from '@/app/[locale]/(users)/_lib/utils/user-permissions';
import {IUserLoginData} from '@users/_lib/models/user-data.interface';

/**
 * Checks if the user is allowed to access dictionary based on path and user type and permission.
 * @param {object} params - The parameters including user.
 * @returns {boolean} - Returns true if the user is allowed to access dictionary.
 */

//TODO:: to implement guard depending on the user later
export const isAllowedToAccessAdminDictionary = ({
	user
}: {
	user: IUserLoginData;
}): boolean => {
	if (user) {
		const {permissions} = user;
		// console.log('permissions create',permissions.includes(USER_PERMISSIONS.DICTIONARY_CREATE))
		// console.log('permissions update',permissions.includes(USER_PERMISSIONS.DICTIONARY_UPDATE))
		// console.log('permissions delete',permissions.includes(USER_PERMISSIONS.DICTIONARY_DELETE))
		// console.log('permissions sync',permissions.includes(USER_PERMISSIONS.DICTIONARY_SYNC))
		// console.log('permissions list',permissions.includes(USER_PERMISSIONS.DICTIONARY_LIST))
		// console.log('hasPermissions',hasPermissions({
		// 	requiredPermissions: [
		// 		USER_PERMISSIONS.DICTIONARY_LIST,
		// 		USER_PERMISSIONS.DICTIONARY_CREATE,
		// 		USER_PERMISSIONS.DICTIONARY_UPDATE,
		// 		USER_PERMISSIONS.DICTIONARY_DELETE,
		// 		USER_PERMISSIONS.DICTIONARY_SYNC
		// 	],
		// 	userPermissions: permissions
		// }))

		return hasPermissions({
			requiredPermissions: [
				USER_PERMISSIONS.DICTIONARY_LIST,
				USER_PERMISSIONS.DICTIONARY_CREATE,
				USER_PERMISSIONS.DICTIONARY_UPDATE,
				USER_PERMISSIONS.DICTIONARY_DELETE,
				USER_PERMISSIONS.DICTIONARY_SYNC
			],
			userPermissions: permissions
		});
	}

	return false;
};
