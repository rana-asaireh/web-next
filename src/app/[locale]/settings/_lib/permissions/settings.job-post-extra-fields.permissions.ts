import {IKbProtectedItem} from '@core-adapter/_lib/model/kb-protected.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {hasPermissions} from '@users/_lib/utils/user-permissions';

const withVisibility = ({
	user,
	requiredPermissions
}: {
	user?: IUserFullData;
	requiredPermissions: string[];
}): Partial<IKbProtectedItem> => {
	if (!user) return {};

	const userPermissions = user.permissions || [];

	return {
		isVisible: hasPermissions({
			requiredPermissions,
			userPermissions
		})
	};
};

export const JOB_POST_EXTRA_FIELDS_PERMISSIONS = {
	canViewJobPostExtraFieldsList: ({
		user
	}: {
		user?: IUserFullData;
	} = {}): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_LIST];

		return {
			requiredPermissions,
			...withVisibility({user, requiredPermissions})
		};
	},
	canViewJobPostExtraFieldsCreate: ({
		user
	}: {
		user?: IUserFullData;
	} = {}): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_CREATE];

		return {
			requiredPermissions,
			...withVisibility({user, requiredPermissions})
		};
	},
	canViewJobPostExtraFieldsUpdate: ({
		user
	}: {
		user?: IUserFullData;
	} = {}): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_UPDATE];

		return {
			requiredPermissions,
			...withVisibility({user, requiredPermissions})
		};
	},
	canViewJobPostExtraFieldsDelete: ({
		user
	}: {
		user?: IUserFullData;
	} = {}): IKbProtectedItem => {
		const requiredPermissions = [USER_PERMISSIONS.JOB_EXTRA_FIELDS_DELETE];

		return {
			requiredPermissions,
			...withVisibility({user, requiredPermissions})
		};
	}
};
