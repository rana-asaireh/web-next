import dayjs from 'dayjs';
import {FieldValues} from 'react-hook-form';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IGrantedUserRecord, IUserDelegationPayload} from '@users/_lib/models/granted-users.interface';
import {formatDateByPattern} from '@bloovo/web-core/utils';

/**
 * Transforms form data into a user delegation API payload.
 * Formats dates to 'YYYY-MM-DD' and conditionally includes delegation_to based on not_specified flag.
 *
 * @param formData - Form values containing roles, delegation dates, and not_specified flag
 * @returns Formatted payload ready for API submission
 */
export const generateUserDelegationPayload = (formData: FieldValues): IUserDelegationPayload => {
	const notSpecified = !!formData.not_specified;

	return {
		roles: formData.roles || [],
		delegation_from: formData.delegation_from
			? formatDateByPattern({
				date: formData.delegation_from,
				pattern: 'YYYY-MM-DD'
			})
			: '',
		...(!notSpecified &&
			formData.delegation_to && {
			delegation_to: formatDateByPattern({
				date: formData.delegation_to,
				pattern: 'YYYY-MM-DD'
			})
		}),
		not_specified: notSpecified
	};
};

/**
 * Extracts and transforms user granted roles data into form-compatible values.
 * Converts date strings to Date objects and maps role objects to their IDs.
 *
 * @param user - Admin user data containing granted_roles information
 * @returns Form values with roles array, delegation dates, and not_specified flag
 */
export const getGrantedUsersFormValues = (user: IAdminUserData): FieldValues => {
	const {roles, delegation_from, delegation_to, not_specified} = user.granted_roles || {};

	return {
		roles: roles?.map(({_id}) => _id) || [],
		delegation_from: delegation_from ? dayjs(delegation_from).toDate() : new Date(),
		delegation_to: delegation_to ? dayjs(delegation_to).toDate() : undefined,
		not_specified: not_specified
	};
};

/**
 * Extracts delegation date boundaries and initial not_specified state from user data.
 * Used to set initial date constraints for the delegation form fields.
 *
 * @param granted_roles -  granted_roles information
 * @returns Object with delegationFromDate, delegationToDate
 */
export const getGrantedUsersDelegationDates = (
	granted_roles: IGrantedUserRecord
): {
	delegationFromDate: Date;
	delegationToDate?: Date;
} => {
	const {delegation_from, delegation_to} = granted_roles;

	return {
		delegationFromDate: dayjs(delegation_from).toDate(),
		delegationToDate: delegation_to ? dayjs(delegation_to).toDate() : undefined
	};
};
