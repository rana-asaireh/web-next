import {IEmployeeRole} from '../models/roles-permissions.interface';
import {EMPLOYEES_APIS} from '../constants/apis';
import {
	revalidateByExactMatchApiKeys,
	revalidateByBaseApiKeys
} from '@core-adapter/_lib/utils/swr';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	LanguagesAbbreviations,
	ITranslateFunction
} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';

export const formatRolesData = ({
	roles,
	locale
}: {
	roles: IEmployeeRole[];
	locale: LanguagesAbbreviations;
}): IKbOption[] => {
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

export const revalidateEmployeesListAfterDelete = async (): Promise<void> => {
	await revalidateByBaseApiKeys({
		keysToRevalidate: [EMPLOYEES_APIS.GET_EMPLOYEES_LIST],
		revalidate: true
	});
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
