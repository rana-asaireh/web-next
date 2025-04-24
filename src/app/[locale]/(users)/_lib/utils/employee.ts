import {
	ITranslateFunction,
	LanguagesAbbreviations
} from '@/core/models/translation.interface';
import {IJbOption} from '@/core/ui/components/models/input-base.interface';
import {
	IEmployeePermission,
	IEmployeeRole
} from '../models/roles-permissions.interface';
import {EMPLOYEES_APIS} from '../constants/apis';
import {
	revalidateByExactMatchApiKeys,
	revalidateByBaseApiKeys
} from '@/core/utils/swr';
import {mutate} from 'swr';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

export const formatRolesData = ({
	roles,
	locale
}: {
	roles: IEmployeeRole[];
	locale: LanguagesAbbreviations;
}): IJbOption[] => {
	return roles?.map((role) => {
		return {
			id: role?._id,
			value: role?._id,
			label: getRoleName({role, locale})
		};
	});
};

export const getRoleName = ({
	role,
	locale
}: {
	role: IEmployeeRole;
	locale: LanguagesAbbreviations;
}): string => {
	return role?.translations?.[locale.toUpperCase() as LanguagesAbbreviations]
		?.name;
};

export const getRolePermissions = ({
	roles,
	rolesIds,
	locale
}: {
	roles: IEmployeeRole[];
	rolesIds: string[];
	locale: LanguagesAbbreviations;
}): IJbOption[] => {
	return roles
		.filter((role) => rolesIds.includes(role._id))
		.flatMap((role) =>
			role.permissions.map((permission) => ({
				id: permission._id,
				value: permission._id,
				label: getPermissionName({permission, locale}),
				disabled: true
			}))
		);
};

export const formatGeneralPermissions = ({
	permissions,
	locale
}: {
	permissions: IEmployeePermission[];
	locale: LanguagesAbbreviations;
}): IJbOption[] => {
	return permissions?.map((permission) => {
		return {
			id: permission?._id,
			value: permission?._id,
			label: getPermissionName({permission, locale})
		};
	});
};

export const getPermissionName = ({
	permission,
	locale
}: {
	permission: IEmployeePermission;
	locale: LanguagesAbbreviations;
}): string => {
	return permission?.translations?.[
		locale.toUpperCase() as LanguagesAbbreviations
	]?.name;
};

export const getEmployeeRoles = ({
	roles,
	locale,
	t
}: {
	roles: IEmployeeRole[];
	locale: LanguagesAbbreviations;
	t: ITranslateFunction;
}): string => {
	return (
		roles
			?.map((role) => getRoleName({role, locale}))
			.join(`${t('comma')} `) || ''
	);
};

export const revalidateEmployeesList = async ({
	employeeId
}: {
	employeeId?: string;
}): Promise<void> => {
	await revalidateByExactMatchApiKeys({
		keysToRevalidate: [
			`${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}`,
			EMPLOYEES_APIS.EDIT_EMPLOYEE.replace('{id}', employeeId as string)
		]
	});
	await revalidateByBaseApiKeys({
		keysToRevalidate: [`${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}`]
	});
};

export const revalidateEmployeesListAfterDelete = async ({
	queryString
}: {
	queryString?: string;
}): Promise<void> => {
	mutate(`${EMPLOYEES_APIS.GET_EMPLOYEES_LIST}${queryString}`);
};

export const getEmployeeStatusColor = ({
	isEmployeeDeleted,
	isEmployeeConfirmed
}: {
	isEmployeeDeleted: boolean;
	isEmployeeConfirmed: boolean;
}): string => {
	if (isEmployeeDeleted) return LAYOUT_COLORS.DANGER_COLOR;
	if (isEmployeeConfirmed) return LAYOUT_COLORS.SUCCESS_COLOR;

	return LAYOUT_COLORS.PENDING_COLOR;
};

export const getEmployeeStatusText = ({
	isEmployeeDeleted,
	isEmployeeConfirmed,
	t
}: {
	isEmployeeDeleted: boolean;
	isEmployeeConfirmed: boolean;
	t: ITranslateFunction;
}): string => {
	if (isEmployeeDeleted) return t('in_active');
	if (isEmployeeConfirmed) return t('active');

	return t('pending');
};

export const getEmployeeDeleteModalTitle = ({
	isDeleteAction,
	t
}: {
	isDeleteAction: boolean;
	t: ITranslateFunction;
}): string => {
	return isDeleteAction ? t('delete_employee') : t('restore_employee');
};
