import {useCallback, useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {UseFormReturn} from 'react-hook-form';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {
	IUserModalFormValues,
	IUserDetailsApiResponse
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';

export const useEditAdminUserFormInitializer = ({
	userId,
	methods
}: {
	userId?: string;
	methods: UseFormReturn<IUserModalFormValues>;
}): {isLoadingUserData: boolean} => {
	const [isLoadingUserData, setIsLoadingUserData] = useState(false);

	const fetchAdminUserDetails =
		useCallback(async (): Promise<IUserDetailsApiResponse | null> => {
			if (!userId) return null;

			return kbFetch(`${ADMIN_USERS_APIS.GET_USERS_LIST}/${userId}`);
		}, [userId]);

	const extractIdsFromArray = (
		arr?: Array<{_id: string} | string>
	): string[] => {
		return (
			arr
				?.map((item) => (typeof item === 'string' ? item : item?._id))
				.filter(Boolean) ?? []
		);
	};

	const extractDelegateeId = (
		delegatee?: {_id: string} | string
	): string | undefined => {
		return typeof delegatee === 'string' ? delegatee : delegatee?._id;
	};

	const transformAdminUserToFormValues = (
		user: IUserDetailsApiResponse
	): IUserModalFormValues => {
		const {roles, admin_org_structures, granted_roles} = user;

		return {
			// Basic Information
			first_name: user.first_name,
			last_name: user.last_name,
			email: user.email,
			employee_number: user.employee_number,
			phone_number: user.phone_number,
			job_title: user.job_title,

			// Roles and Org Structures
			roles: extractIdsFromArray(roles),
			admin_org_structures: extractIdsFromArray(admin_org_structures),

			// Permissions
			can_request_job: user.can_request_job ?? true,
			can_receive_applicant: user.can_receive_applicant ?? true,

			// Delegation Status
			is_delegated: Boolean(user.is_delegated),

			// Delegation Details
			delegation_roles: extractIdsFromArray(granted_roles?.roles),
			delegation_delegatee: extractDelegateeId(granted_roles?.delegatee),
			delegation_from: granted_roles?.delegation_from,
			delegation_to: granted_roles?.delegation_to,
			delegation_not_specified: Boolean(granted_roles?.not_specified)
		};
	};

	const loadUser = useCallback(async () => {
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

	// Trigger admin user data loading
	useEffect(() => {
		loadUser();
	}, [loadUser]);

	return {isLoadingUserData};
};
