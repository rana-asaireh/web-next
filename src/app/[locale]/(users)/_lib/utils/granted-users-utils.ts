import dayjs from 'dayjs';
import {FieldValues} from 'react-hook-form';
import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {IUserDelegationPayload} from '@users/_lib/models/granted-users.interface';

/**
 * Transforms form data into a user delegation API payload.
 * Formats dates to 'YYYY-MM-DD' and conditionally includes delegation_to based on not_specified flag.
 *
 * @param formData - Form values containing roles, delegation dates, and not_specified flag
 * @returns Formatted payload ready for API submission
 */
export const generateUserDelegationPayload = (
	formData: FieldValues
): IUserDelegationPayload => {
	const notSpecified = !!formData.not_specified;

	return {
		roles: formData.roles || [],
		delegation_from: formData.delegation_from
			? dayjs(formData.delegation_from).format('YYYY-MM-DD')
			: '',
		...(!notSpecified &&
			formData.delegation_to && {
			delegation_to: dayjs(formData.delegation_to).format(
				'YYYY-MM-DD'
			)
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
export const getGrantedUsersFormValues = (
	user: IAdminUserData
): FieldValues => {
	const {roles, delegation_from, delegation_to, not_specified} =
		user.granted_roles || {};

	return {
		roles: roles?.map((role) => role._id) || [],
		delegation_from: delegation_from
			? dayjs(delegation_from).toDate()
			: new Date(),
		delegation_to: delegation_to
			? dayjs(delegation_to).toDate()
			: undefined,
		not_specified: not_specified || false
	};
};

/**
 * Extracts delegation date boundaries and initial not_specified state from user data.
 * Used to set initial date constraints for the delegation form fields.
 *
 * @param user - Admin user data containing granted_roles information
 * @returns Object with delegationFromDate, delegationToDate, and initialNotSpecified flag
 */
export const getGrantedUsersDelegationDates = (
	user: IAdminUserData
): {
	delegationFromDate: Date | undefined;
	delegationToDate: Date | undefined;
	initialNotSpecified: boolean;
} => ({
	delegationFromDate: user?.granted_roles?.delegation_from
		? dayjs(user.granted_roles.delegation_from).toDate()
		: undefined,
	delegationToDate: user?.granted_roles?.delegation_to
		? dayjs(user.granted_roles.delegation_to).toDate()
		: undefined,
	initialNotSpecified: user?.granted_roles?.not_specified ?? false
});
