import {useCallback, useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {UseFormReturn} from 'react-hook-form';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUserModalFormValues, IUserDetailsApiResponse} from '@users/_lib/models/admin-users-list.interface';

/**
 * Initializes the admin user form with existing user data in edit mode.
 *
 * This hook fetches the user details from the API and transforms the response
 * into form-compatible values, then resets the form with the loaded data.
 * Handles nested objects (roles, org structures, delegation) by extracting IDs.
 *
 * @param options - The hook options
 * @param options.userId - The user ID to load (undefined for create mode)
 * @param options.methods - React Hook Form methods instance
 * @returns Object containing isLoadingUserData flag indicating fetch in progress.
 */
export const useEditAdminUserFormInitializer = ({
	userId,
	methods
}: {
	userId?: string;
	methods: UseFormReturn<IUserModalFormValues>;
}): {isLoadingUserData: boolean} => {
	// Tracks loading state while fetching user data
	const [isLoadingUserData, setIsLoadingUserData] = useState(false);

	/**
	 * Fetches admin user details from the API.
	 * @returns The user details response or null if no userId
	 */
	const fetchAdminUserDetails = useCallback(async (): Promise<IUserDetailsApiResponse | null> => {
		if (!userId) return null;

		return kbFetch(`${ADMIN_USERS_APIS.GET_USERS_LIST}/${userId}`);
	}, [userId]);

	/**
	 * Extracts IDs from an array of objects or strings.
	 * Handles both populated objects with _id and plain string IDs.
	 * @param arr - Array of objects with _id or string IDs
	 * @returns Array of extracted ID strings
	 */
	const extractIdsFromArray = (arr?: Array<{_id: string} | string>): string[] => {
		return arr?.map((item) => (typeof item === 'string' ? item : item?._id)).filter(Boolean) ?? [];
	};

	/**
	 * Extracts the delegatee ID from either an object or string.
	 * @param delegatee - Delegatee object with _id or string ID
	 * @returns The extracted ID or undefined
	 */
	const extractDelegateeId = (delegatee?: {_id: string} | string): string | undefined => {
		return typeof delegatee === 'string' ? delegatee : delegatee?._id;
	};

	/**
	 * Transforms the API response into form-compatible values.
	 * Extracts IDs from nested objects and sets default values.
	 * @param user - The user details from the API
	 * @returns Form values ready for reset
	 */
	const transformAdminUserToFormValues = (user: IUserDetailsApiResponse): IUserModalFormValues => {
		const {roles, admin_org_structures, granted_roles} = user;

		return {
			...user,
			roles: extractIdsFromArray(roles),
			admin_org_structures: extractIdsFromArray(admin_org_structures),
			can_request_job: user.can_request_job ?? true,
			can_receive_applicant: user.can_receive_applicant ?? true,
			is_delegated: Boolean(user.is_delegated),
			delegation_roles: extractIdsFromArray(granted_roles?.roles),
			delegation_delegatee: extractDelegateeId(granted_roles?.delegatee),
			delegation_from: granted_roles?.delegation_from,
			delegation_to: granted_roles?.delegation_to,
			delegation_not_specified: Boolean(granted_roles?.not_specified)
		};
	};

	/**
	 * Fetches user data and populates the form.
	 * Only runs when userId is provided (edit mode).
	 */
	const loadAdminUserData = useCallback(async () => {
		if (!userId) return;

		setIsLoadingUserData(true);
		try {
			const user = await fetchAdminUserDetails();
			if (!user) return;

			const formValues = transformAdminUserToFormValues(user);
			methods.reset(formValues);
		} finally {
			setIsLoadingUserData(false);
		}
	}, [userId, fetchAdminUserDetails, methods]);

	// Load user data on mount or when userId changes
	useEffect(() => {
		loadAdminUserData();
	}, [loadAdminUserData]);

	return {isLoadingUserData};
};
