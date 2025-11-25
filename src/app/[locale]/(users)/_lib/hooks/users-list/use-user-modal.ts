import {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';

import {useUserModalForm} from './use-user-modal-form';
import {useInternalCandidate} from './use-internal-candidate';
import {useHiringManagerRole} from './use-hiring-manager-role';
import {useEditUserLoader} from './use-edit-user-loader';
import {useHiringManagerToggleGuard} from './use-hiring-manager-toggle-guard';
import {
	IUserModalFormValues,
	IUseUserModal,
	IUseSubmitAdminUserModalReturn,
	IUserGrantedRolesPayload
} from '@users/_lib/models/users-list.interface';
import {
	getConvertToAdminSchema,
	getDelegationToggleSchema,
	getHiringManagerConfigSchema,
	getUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';

export const useUserModal = ({
	userId,
	websiteSettings,
	onSuccess
}: IUseUserModal): IUseSubmitAdminUserModalReturn => {
	const t = useTranslations('users_list');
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

	const selectedRoles = useWatch({control: methods.control, name: 'roles'});
	const isDelegated = !!useWatch({
		control: methods.control,
		name: 'is_delegated'
	});

	// Watch delegation fields to ensure they're always available
	const delegationNotSpecified = useWatch({
		control: methods.control,
		name: 'delegation_not_specified'
	});
	const delegationFrom = useWatch({
		control: methods.control,
		name: 'delegation_from'
	});
	const delegationTo = useWatch({
		control: methods.control,
		name: 'delegation_to'
	});
	const delegationRoles = useWatch({
		control: methods.control,
		name: 'delegation_roles'
	}) as string[] | undefined;
	const delegationDelegatee = useWatch({
		control: methods.control,
		name: 'delegation_delegatee'
	});

	const {hiringManagerRoleId} = useHiringManagerRole();
	const isHiringManagerSelected = useMemo(() => {
		const roles = Array.isArray(selectedRoles) ? selectedRoles : [];
		if (!hiringManagerRoleId) return false;

		return roles.includes(hiringManagerRoleId);
	}, [selectedRoles, hiringManagerRoleId]);

	useHiringManagerToggleGuard({isHiringManagerSelected, methods});

	const {isInternalCandidate} = useInternalCandidate({
		methods,
		websiteSettings
	});

	const {isLoadingUserData} = useEditUserLoader({
		isEditMode,
		userId,
		methods
	});

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const handleFormSubmit = async (data: IUserModalFormValues) => {
		// Clear delegation_to error and value if delegation_not_specified is true
		if (data.delegation_not_specified) {
			methods.clearErrors('delegation_to');
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false
			});
		}

		setIsSubmitting(true);
		setError(null);
		try {
			const payload: IUserModalFormValues & {
				granted_roles?: IUserGrantedRolesPayload;
			} = {
				...data,
				can_request_job: data.can_request_job ?? true,
				can_receive_applicant: data.can_receive_applicant ?? true,
				convert_internal_candidate: !!data.convert_internal_candidate,
				is_delegated: !!data.is_delegated
			};

			if (payload.is_delegated) {
				const notSpecified =
					delegationNotSpecified ?? data.delegation_not_specified;
				const fromValue = delegationFrom ?? data.delegation_from;
				const toValue = delegationTo ?? data.delegation_to;
				const rolesValue =
					delegationRoles ?? data.delegation_roles ?? [];
				const delegateeValue =
					delegationDelegatee ?? data.delegation_delegatee;

				const granted: IUserGrantedRolesPayload = {
					roles: Array.isArray(rolesValue) ? rolesValue : [],
					not_specified: !!notSpecified
				};
				if (delegateeValue) granted.delegatee = delegateeValue;
				if (fromValue) granted.delegation_from = String(fromValue);
				if (!notSpecified && toValue)
					granted.delegation_to = String(toValue);
				payload.granted_roles = granted;
			}

			if (isEditMode && userId) {
				await kbFetch(ADMIN_USERS_APIS.UPDATE_USER({id: userId}), {
					method: 'PUT',
					payload
				});
				showSuccessToast({
					message: t('user_updated_successfully')
				});
			} else {
				await kbFetch(ADMIN_USERS_APIS.CREATE_USER, {
					method: 'POST',
					payload
				});
				showSuccessToast({
					message: t('user_created_successfully')
				});
			}

			await revalidateByBaseApiKeys({
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			});
			onSuccess?.();
		} catch (e) {
			setError(e as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const onSubmit = async (e?: React.BaseSyntheticEvent) => {
		// Clear delegation_to error and value before validation if delegation_not_specified is true
		const currentNotSpecified = !!methods.getValues(
			'delegation_not_specified'
		);
		if (currentNotSpecified) {
			methods.clearErrors('delegation_to');
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false
			});
		}

		// Clear delegation field errors if is_delegated is false
		const currentIsDelegated = !!methods.getValues('is_delegated');
		const delegationFields: Array<keyof IUserModalFormValues> = [
			'delegation_delegatee',
			'delegation_roles',
			'delegation_from',
			'delegation_to',
			'delegation_not_specified'
		];

		if (!currentIsDelegated) {
			methods.clearErrors(delegationFields);
			// Set delegation fields to undefined to prevent validation
			delegationFields.forEach((field) => {
				methods.setValue(field, undefined, {
					shouldValidate: false
				});
			});
		}

		// Manually validate fields based on delegation state
		if (currentNotSpecified || !currentIsDelegated) {
			const allFields = methods.getValues();
			const fieldsToValidate = Object.keys(allFields).filter((key) => {
				if (!currentIsDelegated) {
					// Exclude all delegation fields when is_delegated is false
					return !delegationFields.includes(
						key as keyof IUserModalFormValues
					);
				}

				// Exclude only delegation_to when not_specified is true
				return key !== 'delegation_to';
			});
			const isValid = await methods.trigger(
				fieldsToValidate as Array<keyof IUserModalFormValues>
			);

			if (isValid) {
				await handleFormSubmit(allFields);
			}

			return;
		}

		return methods.handleSubmit(handleFormSubmit)(e);
	};
	const title = isEditMode ? t('update_user_details') : t('create_new_user');

	const submitLabel = isEditMode
		? t('update_button_label')
		: t('create_button_label');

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
		isLoadingUserData,
		error,
		onSubmit,
		submitLabel,
		title
	};
};
