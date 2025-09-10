import {IUserLightData} from '@users/_lib/models/user-data.interface';
import {setLocalStorage, setSessionStorage} from '@bloovo/web-core/utils';

/**
 * Stores user in either localStorage (if remember=true)
 * or sessionStorage (if remember=false).
 */
export const setUserDataStorage = ({
	user,
	remember
}: {
	user: {user?: IUserLightData; token: string; refresh_token: string};
	remember: boolean;
}): void => {
	if (remember) {
		// Set user data in local storage to sync with angular project
		setLocalStorage({
			name: 'user',
			value: user
		});
	} else {
		setSessionStorage({
			name: 'user',
			value: user
		});
	}
};
