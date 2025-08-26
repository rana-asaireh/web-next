import {isRememberMeActive} from '@/app/[locale]/(users)/_lib/utils/user-client-storage-management';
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
	// TODO: Remove `remember` param once all references in shared code are updated.
	// Currently kept for backward compatibility with other developers' work.
	remember?: boolean;
}): void => {
	if (isRememberMeActive() || remember) {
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
