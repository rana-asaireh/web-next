import {useEffect} from 'react';
import {kbFetch} from '@bloovo/web-core/utils';
import {UseFormReturn} from 'react-hook-form';
import {USERS_SETTINGS_LINKS} from '@users/_lib/constants/apis';
import {IUserModalFormValues} from '@users/_lib/models/users-list.interface';

export const useEditUserLoader = ({
	isEditMode,
	userId,
	methods
}: {
	isEditMode: boolean;
	userId?: string;
	methods: UseFormReturn<IUserModalFormValues>;
}): void => {
	useEffect(() => {
		const fetchUser = async () => {
			if (!isEditMode || !userId) return;
			try {
				const user = await kbFetch<{
					_id: string;
					first_name: string;
					last_name: string;
					email: string;
					employee_number?: string;
					phone_number?: string;
					job_title?: string;
					roles: Array<{_id: string} | string>;
					admin_org_structures?: Array<{_id: string} | string>;
					can_request_job?: boolean;
					can_receive_applicant?: boolean;
					is_delegated?: boolean;
					granted_roles?: {
						roles?: Array<{_id: string} | string>;
						delegatee?: {_id: string} | string;
						delegation_from?: string;
						delegation_to?: string;
						not_specified?: boolean;
					};
				}>(`${USERS_SETTINGS_LINKS.GET_USERS_LIST}/${userId}`);
				const extractIdsFromArray = (
					arr?: Array<{_id: string} | string>
				): string[] =>
					Array.isArray(arr)
						? (arr
							.map((item) =>
								typeof item === 'string' ? item : item?._id
							)
							.filter(Boolean) as string[])
						: [];
				const granted = user?.granted_roles;
				methods.reset({
					first_name: user.first_name,
					last_name: user.last_name,
					email: user.email,
					employee_number: user.employee_number,
					phone_number: user.phone_number,
					job_title: user.job_title,
					roles: extractIdsFromArray(user.roles),
					admin_org_structures: extractIdsFromArray(
						user.admin_org_structures
					),
					can_request_job: user.can_request_job ?? true,
					can_receive_applicant: user.can_receive_applicant ?? true,
					is_delegated: !!user.is_delegated,
					delegation_roles: extractIdsFromArray(granted?.roles),
					delegation_delegatee:
						typeof granted?.delegatee === 'string'
							? granted?.delegatee
							: (granted?.delegatee as {_id?: string})?._id,
					delegation_from: granted?.delegation_from,
					delegation_to: granted?.delegation_to,
					delegation_not_specified: !!granted?.not_specified
				});
			} catch {
				// ignore
			}
		};
		void fetchUser();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isEditMode, userId]);
};
