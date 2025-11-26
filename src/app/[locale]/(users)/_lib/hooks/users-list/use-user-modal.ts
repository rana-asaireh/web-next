import {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {isSiteManager as isSiteManagerUtil} from '@users/_lib/utils/user-type';

import {useAdminUserSubmitModalForm} from './use-admin-user-submit-modal-form';
import {useConvertInternalCandidateToAdmin} from './use-convert-internal-candidate-to-admin';
import {useHiringManagerRole} from './use-hiring-manager-role';
import {useEditAdminUserFormInitializer} from './use-edit-admin-user-form-initializer';
import {useHiringManagerToggleGuard} from './use-hiring-manager-toggle-guard';
import {
	IUserModalFormValues,
	IUseUserModal,
	IUseSubmitAdminUserModalReturn,
	IUserGrantedRolesPayload
} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {
	getAdminUsersConvertToAdminSchema,
	getAdminUsersDelegationToggleSchema,
	getAdminUsersHiringManagerConfigSchema,
	getAdminUserModalBaseSchema
} from '@users/_lib/utils/admin-users-list-settings-schema';

export const useUserModal = ({
	userId,
	onSuccess
}: IUseUserModal): IUseSubmitAdminUserModalReturn => {
	const t = useTranslations('users_list');
	const isEditMode = !!userId;

	const {userFullData} = useCurrentUser();
	const isSiteManager = useMemo(
		() => (userFullData ? isSiteManagerUtil({user: userFullData}) : false),
		[userFullData]
	);

	const baseSchema = getAdminUserModalBaseSchema({
		t,
		isEditMode,
		isSiteManager
	});
	const hiringManagerSchema = getAdminUsersHiringManagerConfigSchema({t});
	const convertToAdminSchema = getAdminUsersConvertToAdminSchema({t});
	const delegationToggleSchema = getAdminUsersDelegationToggleSchema({t});

	const {methods, delegationFormSchema, delegationRolesKey} =
		useAdminUserSubmitModalForm();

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

	const isHiringManagerSelected = (
		roles: string[] | string | undefined
	): boolean => {
		const rolesArray = Array.isArray(roles) ? roles : [];
		if (!hiringManagerRoleId) return false;

		return rolesArray.includes(String(hiringManagerRoleId));
	};

	useHiringManagerToggleGuard({
		isHiringManagerSelected,
		methods
	});

	const {isInternalCandidate} = useConvertInternalCandidateToAdmin({
		methods
	});

	const {isLoadingUserData} = useEditAdminUserFormInitializer({
		userId,
		methods
	});

	const [isSubmitting, setIsSubmitting] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const generateDelegationPayload = (data: IUserModalFormValues) => {
		const notSpecified =
			delegationNotSpecified ?? data.delegation_not_specified;
		const fromValue = delegationFrom ?? data.delegation_from;
		const toValue = delegationTo ?? data.delegation_to;
		const rolesValue = delegationRoles ?? data.delegation_roles ?? [];
		const delegateeValue = delegationDelegatee ?? data.delegation_delegatee;

		const granted: IUserGrantedRolesPayload = {
			roles: Array.isArray(rolesValue) ? rolesValue : [],
			not_specified: !!notSpecified
		};
		if (delegateeValue) granted.delegatee = delegateeValue;
		if (fromValue) granted.delegation_from = String(fromValue);
		if (!notSpecified && toValue) granted.delegation_to = String(toValue);

		return granted;
	};

	// Clear delegation_to error and value if delegation_not_specified is true
	const setDefaultDelegationPeriod = () => {
		methods.clearErrors('delegation_to');
		methods.setValue('delegation_to', undefined, {
			shouldValidate: false
		});
	};

	const handleFormSubmit = async (data: IUserModalFormValues) => {
		if (data.delegation_not_specified) setDefaultDelegationPeriod();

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
				payload.granted_roles = generateDelegationPayload(data);
			}

			const adminUserActions = ({id}: {id?: string}) => ({
				create: async () => {
					await kbFetch(ADMIN_USERS_APIS.CREATE_USER, {
						method: 'POST',
						payload
					});
					showSuccessToast({
						message: t('user_created_successfully')
					});
				},
				update: async () => {
					await kbFetch(ADMIN_USERS_APIS.UPDATE_USER({id: id!}), {
						method: 'PUT',
						payload
					});
					showSuccessToast({
						message: t('user_updated_successfully')
					});
				}
			});

			const action = userId ? 'update' : 'create';
			await adminUserActions({id: userId})[action]();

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

	const resetDelegationFields = ({
		delegationFields
	}: {
		delegationFields: Array<keyof IUserModalFormValues>;
	}) => {
		methods.clearErrors(delegationFields);
		delegationFields.forEach((field) => {
			methods.setValue(field, undefined, {shouldValidate: false});
		});
	};

	const validateAndSubmitExcludingDelegationFields = async ({
		delegationFields,
		isDelegated
	}: {
		delegationFields: Array<keyof IUserModalFormValues>;
		isDelegated: boolean;
	}) => {
		const allFields = methods.getValues();
		const fieldsToValidate = Object.keys(allFields).filter((key) => {
			if (!isDelegated) {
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

		if (!currentIsDelegated) resetDelegationFields({delegationFields});

		// Manually validate fields based on delegation state
		if (currentNotSpecified || !currentIsDelegated) {
			await validateAndSubmitExcludingDelegationFields({
				delegationFields,
				isDelegated: currentIsDelegated
			});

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
		delegationRolesKey,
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
