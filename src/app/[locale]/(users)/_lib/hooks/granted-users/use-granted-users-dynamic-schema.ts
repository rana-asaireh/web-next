import {useCallback, useEffect, useMemo} from 'react';
import {useWatch} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {
	IUseGrantedUsersDynamicSchemaProps,
	IUseGrantedUsersDynamicSchemaReturn
} from '@users/_lib/models/granted-users.interface';

/**
 * Manages dynamic form schema updates for granted users delegation date fields.
 * Watches form values and adjusts field constraints (min/max dates, disabled state, validations)
 * based on the current delegation period selection.
 *
 * @param methods - React Hook Form methods for form control and value management
 * @param grantedUsersInitialEditSchema - Base input schema to be dynamically modified
 * @param delegationFromDate - Optional minimum date constraint for delegation_from field
 * @returns Updated UI schema with dynamic field constraints and current watched values
 */
export const useGrantedUsersDynamicSchema = ({
	methods,
	grantedUsersInitialEditSchema,
	delegationFromDate
}: IUseGrantedUsersDynamicSchemaProps): IUseGrantedUsersDynamicSchemaReturn => {
	const [notSpecified, currentDelegationFrom, currentDelegationTo] = useWatch(
		{
			control: methods.control,
			name: ['not_specified', 'delegation_from', 'delegation_to']
		}
	);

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
				minDate:
					currentDelegationFrom || delegationFromDate || new Date(),
				disabled: notSpecified,
				validations: notSpecified ? [] : [{rule: 'required'}]
			}
		};

		return grantedUsersInitialEditSchema.map((field) =>
			fieldUpdates[field.name]
				? ({...field, ...fieldUpdates[field.name]} as InputSchema)
				: field
		);
	}, [
		grantedUsersInitialEditSchema,
		currentDelegationFrom,
		currentDelegationTo,
		notSpecified,
		delegationFromDate
	]);

	return {
		grantedUsersFinalEditSchema,
		notSpecified: !!notSpecified,
		delegationFrom: currentDelegationFrom,
		delegationTo: currentDelegationTo
	};
};
