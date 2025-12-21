import {useEffect, useState} from 'react';
import {FieldValues, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {
	getGrantedUsersEditSchema,
	getGrantedUsersDelegationFromSchema,
	getGrantedUsersDelegationToSchema
} from '@users/_lib/utils/granted-users-schema';
import {generateUserDelegationPayload, getGrantedUsersFormValues} from '@users/_lib/utils/granted-users-utils';
import {useLocale, useTranslations} from 'next-intl';
import {kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseEditGrantedUsersReturn} from '@users/_lib/models/granted-users.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

/**
 * Manages the edit granted users modal state, form, and submission logic.
 * Handles delegation period updates for granted user roles including form initialization,
 * validation schema generation, and API submission.
 *
 * @param user - The admin user data containing granted roles and delegation information
 * @returns Modal controls, form methods, submit handler, loading state, and schema configuration
 */
export const useEditGrantedUsers = ({user}: {user: IAdminUserData}): IUseEditGrantedUsersReturn => {
	const locale = useLocale();
	const t = useTranslations();
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors, resetErrors} = useError();

	const [isEditGrantedUsersModalOpened, {open: openEditGrantedUsersModal, close: closeEditGrantedUsersModal}] =
		useDisclosure(false);

	// Get initial form values
	const initialFormValues = getGrantedUsersFormValues(user);

	// Build complete schema with all fields including dynamic date fields
	// Build schema based on initial not_specified state
	const buildCompleteSchema = () => {
		const baseSchema = getGrantedUsersEditSchema({locale, t});
		const delegationFromDate = initialFormValues.delegation_from as Date | undefined;
		const delegationToDate = initialFormValues.delegation_to as Date | undefined;
		const notSpecified = initialFormValues.not_specified as boolean | undefined;

		return [
			...baseSchema,
			getGrantedUsersDelegationFromSchema({
				t,
				locale,
				delegationToDate,
				delegationFromDate
			}),
			// Use initial not_specified state to determine if delegation_to should have validation
			getGrantedUsersDelegationToSchema({
				t,
				locale,
				delegationFromDate,
				disabled: !!notSpecified // Based on initial state - UI disabled state is handled in the component
			})
		];
	};

	const completeSchema = buildCompleteSchema();
	const baseGrantedUsersEditSchema = getGrantedUsersEditSchema({locale, t});

	const methods = useZodForm<FieldValues>({
		inputSchema: completeSchema,
		validateDependencyFields: true,
		defaultValues: initialFormValues
	});

	// Watch not_specified to dynamically update validation and field value
	const notSpecified = useWatch({control: methods.control, name: 'not_specified'});

	useEffect(() => {
		if (notSpecified === undefined) return;

		if (notSpecified) {
			// When not_specified becomes true, clear delegation_to value and errors
			// Use resetField to properly reset the field to undefined and clear all state
			methods.resetField('delegation_to', {
				defaultValue: '',
				keepError: false,
				keepDirty: false,
				keepTouched: false
			});
		} else {
			// When not_specified becomes false, trigger validation to ensure required rule applies
			methods.trigger('delegation_to', {shouldFocus: false});
		}
	}, [notSpecified, methods]);

	useEffect(() => {
		if (!user?.granted_roles) {
			return;
		}

		const formValues = getGrantedUsersFormValues(user);
		methods.reset(formValues);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isEditGrantedUsersModalOpened]);

	const onSubmit = async (formData: FieldValues) => {
		if (!user?._id) return;

		// Ensure delegation_to is undefined when not_specified is true
		if (formData.not_specified) {
			methods.clearErrors('delegation_to');
			formData.delegation_to = undefined;
		}

		// Manual validation for delegation_to when not_specified is false
		// This handles cases where not_specified was toggled after modal opened
		// The schema validation is static, so we need to check the current state
		if (!formData.not_specified && !formData.delegation_to) {
			// First mark field as touched so the error will be visible
			methods.setValue('delegation_to', undefined, {
				shouldValidate: false,
				shouldTouch: true,
				shouldDirty: false
			});

			// Then set error with proper message - this will display in the UI
			methods.setError(
				'delegation_to',
				{
					type: 'required',
					message: t('core.required_validation')
				},
				{
					shouldFocus: true
				}
			);

			return;
		}

		setIsLoading(true);

		resetErrors();

		try {
			await kbFetch<IAdminUserData>(ADMIN_USERS_APIS.UPDATE_USER_DELEGATION({userId: user._id}), {
				method: 'PUT',
				payload: generateUserDelegationPayload(formData)
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [ADMIN_USERS_APIS.GET_USERS_LIST]
			});

			closeEditGrantedUsersModal();
		} catch (error) {
			setErrors(error as Error);
		} finally {
			setIsLoading(false);
		}
	};

	/**
	 * Wraps handleSubmit to intercept validation errors for delegation_to when not_specified is true.
	 * This allows the form to submit even when Zod validation fails for delegation_to,
	 * since the static schema doesn't know about the dynamic not_specified state.
	 */
	const handlePreSubmit: typeof methods.handleSubmit = (onValid, onInvalid) => {
		return methods.handleSubmit(onValid, (errors) => {
			// On validation error, check if delegation_to error should be ignored
			// This happens when not_specified is true but Zod schema still has required rule
			const currentNotSpecified = methods.getValues('not_specified');
			if (currentNotSpecified && errors.delegation_to) {
				// Clear the error and manually call onSubmit with current form data
				// This bypasses Zod validation since we know not_specified is true
				methods.clearErrors('delegation_to');
				if (!isLoading && onValid) {
					onValid(methods.getValues());
				}
			} else if (onInvalid) {
				onInvalid(errors);
			}
		});
	};

	return {
		isEditGrantedUsersModalOpened,
		openEditGrantedUsersModal,
		closeEditGrantedUsersModal,
		methods: {
			...methods,
			handleSubmit: handlePreSubmit
		},
		onSubmit,
		isLoading,
		baseGrantedUsersEditSchema
	};
};
