import {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {
	getConvertToAdminSchema,
	getDelegationToggleSchema,
	getHiringManagerConfigSchema,
	getUserModalBaseSchema
} from '@settings/_lib/utils/users/users-list/user-modal.schema';
import {revalidateByExactMatchApiKeys} from '@core-adapter/_lib/utils/swr';
import {USERS_SETTINGS_LINKS} from '@settings/_lib/constants/api';
import {kbFetch} from '@bloovo/web-core/utils';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';
import {
	IUserModalFormValues,
	IUseUserModal,
	IUseUserModalReturn
} from '@settings/_lib/models/settings.users.interface';
import {useUserModalForm} from './use-user-modal-form';
import {useInternalCandidate} from './use-internal-candidate';
import {useHiringManagerRole} from './use-hiring-manager-role';
import {useEditUserLoader} from './use-edit-user-loader';
import {useHmToggleGuard} from './use-hm-toggle-guard';

export const useUserModal = ({
	userId,
	websiteSettings,
	onSuccess
}: IUseUserModal): IUseUserModalReturn => {
	const t = useTranslations('settings_users_list');
	const isEditMode = !!userId;

	const {userFullData} = useCurrentUser();
	const isSiteManager = useMemo(
		() => (userFullData ? isSiteManagerUtil({user: userFullData}) : false),
		[userFullData]
	);

	const baseSchema = getUserModalBaseSchema({t, isEditMode, isSiteManager});
	const hiringManagerSchema = getHiringManagerConfigSchema({t});
	const convertToAdminSchema = getConvertToAdminSchema({t});
	const delegationToggleSchema = getDelegationToggleSchema({t});

	const {methods, delegationFormSchema} = useUserModalForm({
		t,
		baseSchema,
		hiringManagerSchema,
		convertToAdminSchema,
		delegationToggleSchema
	});

	const selectedRoles =
		useWatch({control: methods.control, name: 'roles'}) || [];
	const isDelegated = !!useWatch({
		control: methods.control,
		name: 'is_delegated'
	});

	const {hiringManagerRoleId} = useHiringManagerRole();
	const isHiringManagerSelected = useMemo(() => {
		if (!Array.isArray(selectedRoles) || !hiringManagerRoleId) return false;

		return selectedRoles.includes(hiringManagerRoleId);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [JSON.stringify(selectedRoles), hiringManagerRoleId]);

	useHmToggleGuard({isHiringManagerSelected, methods});

	const {isInternalCandidate} = useInternalCandidate({
		methods,
		websiteSettings
	});

	useEditUserLoader({isEditMode, userId, methods});

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);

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
