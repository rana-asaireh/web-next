import {useEffect, useMemo, useState, type BaseSyntheticEvent} from 'react';
import {useWatch, type UseFormReturn} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getConvertToAdminSchema,
	getDelegationSchema,
	getDelegationFormSchema,
	getHiringManagerConfigSchema,
	getUserModalBaseSchema
} from '@/app/[locale]/settings/_lib/utils/users/users-list/user-modal.schema';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';

export interface IUserModalFormValues {
	first_name: string;
	last_name: string;
	email: string;
	employee_number?: string;
	phone_number?: string;
	job_title?: string;
	roles: string[];
	admin_org_structures?: string[];
	can_request_job?: boolean;
	can_receive_applicant?: boolean;
	convert_internal_candidate?: boolean;
	is_delegated?: boolean;
	delegation_roles?: string[];
	delegation_delegatee?: string;
	delegation_from?: string;
	delegation_to?: string;
	delegation_not_specified?: boolean;
}

interface IRoleDoc {
	_id: string;
	fixed?: boolean;
	name?: string;
}

interface IRolesResponse {
	docs?: IRoleDoc[];
}

type OnSubmitHandler = (e?: BaseSyntheticEvent) => Promise<void>;
interface IUseUserModalReturn {
	methods: UseFormReturn<IUserModalFormValues>;
	baseSchema: ReturnType<typeof getUserModalBaseSchema>;
	hiringManagerSchema: ReturnType<typeof getHiringManagerConfigSchema>;
	convertToAdminSchema: ReturnType<typeof getConvertToAdminSchema>;
	delegationSchema: ReturnType<typeof getDelegationSchema>;
	delegationFormSchema: ReturnType<typeof getDelegationFormSchema>;
	isDelegated: boolean;
	isHiringManagerSelected: boolean;
	isInternalCandidate: boolean;
	isSubmitting: boolean;
	error: Error | null;
	onSubmit: OnSubmitHandler;
}

export const useUserModal = ({
	userId,
	websiteSettings,
	onSuccess
}: {
	userId?: string;
	websiteSettings?: {
		enable_internal_data_hub?: boolean;
		internal_candidates_as_admin_users?: boolean;
	};
	onSuccess?: () => void;
}): IUseUserModalReturn => {
	const t = useTranslations('settings_users_list');
	const isEditMode = !!userId;

	// current user → decide on org structures visibility
	const {userFullData} = useCurrentUser();
	const isSiteManager = useMemo(
		() => (userFullData ? isSiteManagerUtil({user: userFullData}) : false),
		[userFullData]
	);

	const baseSchema = useMemo(
		() => getUserModalBaseSchema({t, isEditMode, isSiteManager}),
		[t, isEditMode, isSiteManager]
	);

	const hiringManagerSchema = useMemo(
		() => getHiringManagerConfigSchema({t}),
		[t]
	);
	const convertToAdminSchema = useMemo(
		() => getConvertToAdminSchema({t}),
		[t]
	);
	const delegationToggleSchema = useMemo(() => getDelegationSchema({t}), [t]);
	const delegationFormSchema = useMemo(
		() => getDelegationFormSchema({t}),
		[t]
	);

	const methods = useZodForm<IUserModalFormValues>({
		inputSchema: baseSchema,
		shouldUnregister: true
	});

	// state
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);
	const [isInternalCandidate, setIsInternalCandidate] = useState(false);
	const [hiringManagerRoleId, setHiringManagerRoleId] = useState<
		string | undefined
	>(undefined);

	// detect email changes and check if candidate exists (when settings allow)
	const emailValue = useWatch({control: methods.control, name: 'email'});
	useEffect(() => {
		if (!emailValue) return;
		const canCheck =
			websiteSettings?.enable_internal_data_hub ||
			websiteSettings?.internal_candidates_as_admin_users;
		if (!canCheck) return;

		const timeout = setTimeout(async () => {
			try {
				const {is_internal_candidate} = await kbFetch<{
					is_internal_candidate: boolean;
				}>(USERS_SETTINGS_LINKS.IS_INTERNAL_CANDIDATE, {
					method: 'POST',
					payload: {email: emailValue}
				});
				setIsInternalCandidate(!!is_internal_candidate);
				if (is_internal_candidate) {
					methods.setValue('convert_internal_candidate', true, {
						shouldValidate: false
					});
				}
			} catch {
				// ignore
			}
		}, 400);

		return () => clearTimeout(timeout);
	}, [
		emailValue,
		websiteSettings?.enable_internal_data_hub,
		websiteSettings?.internal_candidates_as_admin_users,
		methods
	]);

	// fetch roles to locate hiring manager role id (fixed role)
	useEffect(() => {
		const load = async () => {
			try {
				const result = await kbFetch<IRolesResponse>(
					USERS_SETTINGS_LINKS.GET_USERS_ROLES_FOR_FILTER
				);
				const hm = result?.docs?.find((r) => r.fixed);
				setHiringManagerRoleId(hm?._id);
			} catch {
				// ignore
			}
		};
		load();
	}, []);

	// load user data for edit mode and populate form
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
				const mapIds = (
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
					roles: mapIds(user.roles),
					admin_org_structures: mapIds(user.admin_org_structures),
					can_request_job: user.can_request_job ?? true,
					can_receive_applicant: user.can_receive_applicant ?? true,
					is_delegated: !!user.is_delegated,
					delegation_roles: mapIds(granted?.roles),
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

	// derive: is HM selected
	const selectedRoles =
		useWatch({control: methods.control, name: 'roles'}) || [];
	const isDelegated = !!useWatch({
		control: methods.control,
		name: 'is_delegated'
	});
	const isHiringManagerSelected = useMemo(() => {
		if (!Array.isArray(selectedRoles) || !hiringManagerRoleId) return false;

		return selectedRoles.includes(hiringManagerRoleId);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [JSON.stringify(selectedRoles), hiringManagerRoleId]);

	// ensure at least one of HM toggles when HM selected
	useEffect(() => {
		if (!isHiringManagerSelected) return;
		const canRequest = methods.getValues('can_request_job');
		const canReceive = methods.getValues('can_receive_applicant');
		if (!canRequest && !canReceive) {
			methods.setValue('can_request_job', true, {shouldValidate: false});
		}
	}, [isHiringManagerSelected, methods]);

	const onSubmit = methods.handleSubmit(async (data) => {
		setIsSubmitting(true);
		setError(null);
		try {
			const payload: IUserModalFormValues & {
				granted_roles?: {
					roles: string[];
					delegation_from?: string;
					delegation_to?: string;
					delegatee?: string;
					not_specified?: boolean;
				};
			} = {
				...data,
				can_request_job: data.can_request_job ?? true,
				can_receive_applicant: data.can_receive_applicant ?? true,
				convert_internal_candidate: !!data.convert_internal_candidate,
				is_delegated: !!data.is_delegated
			};

			if (payload.is_delegated) {
				const notSpecified = methods.getValues(
					'delegation_not_specified'
				);
				const delegationFrom = methods.getValues('delegation_from');
				const delegationTo = methods.getValues('delegation_to');
				const delegationRoles =
					methods.getValues('delegation_roles') || [];
				const delegatee = methods.getValues('delegation_delegatee');
				const granted: {
					roles: string[];
					delegation_from?: string;
					delegation_to?: string;
					delegatee?: string;
					not_specified: boolean;
				} = {
					roles: Array.isArray(delegationRoles)
						? delegationRoles
						: [],
					not_specified: !!notSpecified
				};
				if (delegatee) granted.delegatee = delegatee;
				if (delegationFrom)
					granted.delegation_from = String(delegationFrom);
				if (!notSpecified && delegationTo)
					granted.delegation_to = String(delegationTo);
				payload.granted_roles = granted;
			}

			if (isEditMode && userId) {
				await kbFetch(USERS_SETTINGS_LINKS.UPDATE_USER({id: userId}), {
					method: 'PUT',
					payload
				});
			} else {
				await kbFetch(USERS_SETTINGS_LINKS.CREATE_USER, {
					method: 'POST',
					payload
				});
			}

			await revalidateByExactMatchApiKeys({
				keysToRevalidate: [USERS_SETTINGS_LINKS.GET_USERS_LIST],
				revalidate: true
			});
			onSuccess?.();
		} catch (e) {
			setError(e as Error);
		} finally {
			setIsSubmitting(false);
		}
	});

	return {
		methods,
		baseSchema,
		hiringManagerSchema,
		convertToAdminSchema,
		delegationSchema: delegationToggleSchema,
		delegationFormSchema,
		isDelegated,
		isHiringManagerSelected,
		isInternalCandidate,
		isSubmitting,
		error,
		onSubmit
	};
};

export type UseUserModalReturn = ReturnType<typeof useUserModal>;
