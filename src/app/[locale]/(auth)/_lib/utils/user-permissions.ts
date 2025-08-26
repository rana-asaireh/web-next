import {setLocalStorage, setSessionStorage} from '@bloovo/web-core/utils';

/**
 * Stores permissions in either localStorage (if remember=true)
 * or sessionStorage (if remember=false).
 */
export const setUserPermissionsStorage = ({
	permissions,
	remember
}: {
	permissions: string[];
	remember: boolean;
}): void => {
	if (remember) {
		setLocalStorage({
			name: 'permissions',
			value: permissions
		});
	} else {
		setSessionStorage({
			name: 'permissions',
			value: permissions
		});
	}
};
