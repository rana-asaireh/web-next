import {useEffect, useState} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {UseFormReturn} from 'react-hook-form';
import {USERS_APIS} from '@users/_lib/constants/apis';
import {
	IUserModalFormValues,
	IUserDetailsApiResponse
} from '@users/_lib/models/users-list.interface';

export const useEditUserLoader = ({
	isEditMode,
	userId,
	methods
}: {
	isEditMode: boolean;
	userId?: string;
	methods: UseFormReturn<IUserModalFormValues>;
}): {isLoadingUserData: boolean} => {
	const [isLoadingUserData, setIsLoadingUserData] = useState(false);

	useEffect(() => {
		const fetchUser = async () => {
			if (!isEditMode || !userId) {
				setIsLoadingUserData(false);

				return;
			}
			setIsLoadingUserData(true);
			try {
				const user = await kbFetch<IUserDetailsApiResponse>(
					`${USERS_APIS.GET_USERS_LIST}/${userId}`
				);
				const extractIds = (
					arr?: Array<{_id: string} | string>
				): string[] =>
					(arr
						?.map((item) =>
							typeof item === 'string' ? item : item?._id
						)
						.filter(Boolean) as string[]) ?? [];
				const getDelegateeId = (
					delegatee?: {_id: string} | string
				): string | undefined =>
					typeof delegatee === 'string' ? delegatee : delegatee?._id;
				const {
					first_name,
					last_name,
					email,
					employee_number,
					phone_number,
					job_title,
					roles,
					admin_org_structures,
					can_request_job,
					can_receive_applicant,
					is_delegated,
					granted_roles: granted
				} = user;
				methods.reset({
					first_name,
					last_name,
					email,
					employee_number,
					phone_number,
					job_title,
					roles: extractIds(roles),
					admin_org_structures: extractIds(admin_org_structures),
					can_request_job: can_request_job ?? true,
					can_receive_applicant: can_receive_applicant ?? true,
					is_delegated: !!is_delegated,
					delegation_roles: extractIds(granted?.roles),
					delegation_delegatee: getDelegateeId(granted?.delegatee),
					delegation_from: granted?.delegation_from,
					delegation_to: granted?.delegation_to,
					delegation_not_specified: !!granted?.not_specified
				});
			} finally {
				setIsLoadingUserData(false);
			}
		};
		void fetchUser();
	}, [isEditMode, userId, methods]);

	return {isLoadingUserData};
};
