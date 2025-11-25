import dayjs from 'dayjs';
import {FieldValues} from 'react-hook-form';
import {IAdminUserData} from '../models/user-data.interface';

interface IUserDelegationPayload {
	roles: string[];
	delegation_from: string;
	delegation_to?: string;
	not_specified: boolean;
}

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

export const getDelegationDates = (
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
