import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {FieldValues, ResolverOptions, useForm, useWatch} from 'react-hook-form';
import {useDisclosure} from '@mantine/hooks';
import {InputSchema} from '@bloovo/web-core/ui';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchema} from '@bloovo/web-core/utils';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {getGrantedUsersEditSchema} from '@users/_lib/utils/granted-users-schema';
import {
	generateUserDelegationPayload,
	getGrantedUsersDelegationDates,
	getGrantedUsersFormValues
} from '@users/_lib/utils/granted-users-utils';
import {useLocale, useTranslations} from 'next-intl';
import {kbFetch} from '@bloovo/web-core/utils';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {ADMIN_USERS_APIS} from '@users/_lib/constants/apis';
import {IUseEditGrantedUsersReturn} from '@users/_lib/models/granted-users.interface';
import {$ZodIssue, ParseContext} from 'zod/v4/core';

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

	// get initial delegation dates from user data
	const {delegationFromDate, delegationToDate} = getGrantedUsersDelegationDates(user.granted_roles);

	// Get initial form values
	const initialFormValues = useMemo(() => getGrantedUsersFormValues(user), [user]);
	const initialNotSpecified = !!initialFormValues.not_specified;

	// Generate static form schema with date constraints
	const grantedUsersInitialEditSchema = useMemo(
		() =>
			getGrantedUsersEditSchema({
				locale,
				t,
				delegationFromDate,
				delegationToDate
			}),
		[locale, t, delegationFromDate, delegationToDate]
	);

	// Create initial dynamic schema based on initial form values
	const initialDynamicSchema = useMemo((): InputSchema[] => {
		const fieldUpdates: Record<string, Partial<InputSchema>> = {
			delegation_to: {
				validations: initialNotSpecified ? [] : [{rule: 'required'}]
			}
		};

		return grantedUsersInitialEditSchema.map((field) =>
			fieldUpdates[field.name] ? ({...field, ...fieldUpdates[field.name]} as InputSchema) : field
		);
	}, [grantedUsersInitialEditSchema, initialNotSpecified]);

	// Use a ref to store the current dynamic schema for the resolver
	const dynamicSchemaRef = useRef<InputSchema[]>(initialDynamicSchema);

	// Create resolver that always uses the latest schema from ref
	const tCore = useTranslations('core');
	const resolver = useCallback(
		async (data: FieldValues, context: ParseContext<$ZodIssue>, options: ResolverOptions<FieldValues>) => {
			const schema = createZodSchema({
				inputSchema: dynamicSchemaRef.current,
				t: tCore
			});

			return await zodResolver(schema)(data, context, options);
		},
		[tCore]
	);

	// Initialize form with resolver that uses ref
	const methods = useForm<FieldValues>({
		resolver,
		defaultValues: initialFormValues
	});

	const [notSpecified, currentDelegationFrom, currentDelegationTo] = useWatch({
		control: methods.control,
		name: ['not_specified', 'delegation_from', 'delegation_to']
	});

	// Clear delegation_to field when "not specified" checkbox is checked
	const clearDelegationToField = useCallback(() => {
		methods.setValue('delegation_to', '', {shouldValidate: false});
		methods.clearErrors('delegation_to');
	}, [methods]);

	useEffect(() => {
		if (notSpecified) clearDelegationToField();
	}, [notSpecified, clearDelegationToField]);

	// Build dynamic schema with updated date constraints and validation rules
	const grantedUsersFinalEditSchema = useMemo((): InputSchema[] => {
		const fieldUpdates: Record<string, Partial<InputSchema>> = {
			delegation_from: {
				maxDate: currentDelegationTo
			},
			delegation_to: {
				minDate: currentDelegationFrom || delegationFromDate || new Date(),
				disabled: notSpecified,
				validations: notSpecified ? [] : [{rule: 'required'}]
			}
		};

		return grantedUsersInitialEditSchema.map((field) =>
			fieldUpdates[field.name] ? ({...field, ...fieldUpdates[field.name]} as InputSchema) : field
		);
	}, [grantedUsersInitialEditSchema, currentDelegationFrom, currentDelegationTo, notSpecified, delegationFromDate]);

	// Update ref with latest dynamic schema so resolver always uses current validation rules
	useEffect(() => {
		dynamicSchemaRef.current = grantedUsersFinalEditSchema;
	}, [grantedUsersFinalEditSchema]);

	// Reset form values when modal opens or user data changes
	const resetFormData = useCallback(() => {
		const formValues = getGrantedUsersFormValues(user);
		methods.reset(formValues);
	}, [user, methods]);

	useEffect(() => {
		if (!user?.granted_roles) return;
		resetFormData();
	}, [isEditGrantedUsersModalOpened, resetFormData, user?.granted_roles]);

	const onSubmit = async (formData: FieldValues) => {
		if (!user?._id) return;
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

	return {
		isEditGrantedUsersModalOpened,
		openEditGrantedUsersModal,
		closeEditGrantedUsersModal,
		methods,
		onSubmit,
		isLoading,
		grantedUsersFinalEditSchema
	};
};
