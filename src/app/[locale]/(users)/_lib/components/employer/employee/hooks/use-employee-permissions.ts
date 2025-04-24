import {useEffect, useState} from 'react';
import {useFormContext} from 'react-hook-form';
import {
	IJbCheckbox,
	IJbCheckboxOption
} from '@/core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import usePermissions from '../hooks/use-permissions';
import useEmployeeRoles from '@users/_lib/hooks/use-employee-roles';
import {
	IGetPermissionChecked,
	IUseEmployeePermissions
} from '@users/_lib/models/roles-permissions.interface';

const useEmployeePermissions = (): IUseEmployeePermissions => {
	const [updatedPermissionsData, setUpdatedPermissionsData] = useState<
		| {
				optionsSchema: IJbCheckbox;
		  }[]
		| undefined
	>();
	const [isSelectAllDisabled, setIsSelectAllDisabled] = useState(false);
	const [hasSelectAllValue, setHasSelectAllValue] = useState(false);
	const [latestActiveField, setLatestActiveField] = useState('');
	const {permissions, isLoading} = usePermissions();
	const {
		getRolesPermissions,
		allRolesPermissions,
		loading: rolesLoading
	} = useEmployeeRoles();
	const {watch, setValue} = useFormContext();
	const [
		dashboard,
		applications,
		jobs,
		companyProfile,
		candidateSearch,
		settings,
		employeePermissions,
		selectAllValue,
		rolesValue
	] = watch([
		'dashboard',
		'applications',
		'jobs',
		'company-profile',
		'candidate-search',
		'settings',
		'permissions',
		'select_all',
		'roles'
	]);

	const permissionsFields = [
		dashboard,
		applications,
		jobs,
		companyProfile,
		candidateSearch,
		settings
	];

	const getAllCheckedPermissionsGroupsOptions = ({
		permissionsFields
	}: {
		permissionsFields: string[][];
	}) => {
		return permissionsFields.flat().filter(Boolean);
	};

	const getAllPermissionsOptions = (): IJbCheckboxOption[] =>
		updatedPermissionsData?.flatMap(
			(item) => item.optionsSchema?.options ?? []
		) ?? [];

	const filteredSelectedPermissions = getAllCheckedPermissionsGroupsOptions({
		permissionsFields
	});
	const totalSelectedOptions = filteredSelectedPermissions?.length;

	const isAllPermissonsOptionsSelected =
		totalSelectedOptions > 0 &&
		totalSelectedOptions === getAllPermissionsOptions().length;

	useEffect(() => {
		if (permissions?.length) {
			setUpdatedPermissionsData(permissions);
		}
	}, [permissions]);

	// in the case that the selected options where is all permissions
	// then the select all checkbox must be checked
	// (for ex: check 'Admin Account' role then uncheck it)
	useEffect(() => {
		if (isAllPermissonsOptionsSelected) {
			setValue('select_all', ['select_all']);
		}
	}, [rolesValue]);

	useEffect(() => {
		if (!isAllPermissonsOptionsSelected) {
			setValue('select_all', []);
			setValue('permissions', []);
		} else {
			setValue('select_all', ['select_all']);
		}
	}, [isAllPermissonsOptionsSelected]);

	useEffect(() => {
		if (permissions?.length) {
			updatePermissionsDataBasedOnSelection({
				permissionsToUpdate: permissions
			});
		}
	}, [
		permissions,
		employeePermissions,
		selectAllValue,
		rolesValue,
		rolesLoading
	]);

	// check if a permissions array has a specific key
	const checkIfPermissionsIncludesAnOption = ({
		permissions,
		optionId
	}: {
		permissions: string[];
		optionId: string;
	}): boolean => {
		return permissions?.includes(optionId);
	};

	const getPermissionCheckedState = ({
		latestActiveField,
		isRoleBased,
		hasSelectAll,
		isChecked
	}: IGetPermissionChecked): boolean =>
		latestActiveField === 'select_all' && !isRoleBased && !hasSelectAll
			? false
			: isChecked;

	const updatePermissionsDataBasedOnSelection = ({
		permissionsToUpdate = updatedPermissionsData
	}: {
		permissionsToUpdate?: {optionsSchema: IJbCheckbox}[];
	}) => {
		if (!permissionsToUpdate || rolesLoading) return;

		const hasRoles = !!rolesValue?.length;
		const hasSelectAll = selectAllValue?.length;
		const {rolesPermissions, isAdmin} = hasRoles
			? getRolesPermissions({roleIds: rolesValue})
			: {rolesPermissions: [], isAdmin: false};

		const updatedData = permissionsToUpdate?.map((item) => {
			const updatedOptions = item.optionsSchema?.options?.map(
				(option) => {
					const isRoleBased =
						hasRoles &&
						rolesPermissions?.includes(option.value as string);
					const isPermissionsHasOption =
						checkIfPermissionsIncludesAnOption({
							permissions: employeePermissions,
							optionId: option?.id
						});
					const isFilteredSelectedPermissionsHasOption =
						checkIfPermissionsIncludesAnOption({
							permissions: filteredSelectedPermissions,
							optionId: option?.id
						});
					// isChecked is the cases that the permission option must be checked on it
					const isChecked =
						isAdmin ||
						removeRoleBasedOptions({
							permissionsList: filteredSelectedPermissions
						})?.includes(option.id) ||
						!!hasSelectAll ||
						isRoleBased ||
						(isPermissionsHasOption && hasRoles) ||
						isPermissionsHasOption ||
						isFilteredSelectedPermissionsHasOption;
					const isDisabled = isAdmin || isRoleBased;

					return {
						...option,
						disabled: isDisabled,
						checked: getPermissionCheckedState({
							latestActiveField,
							isRoleBased,
							isChecked,
							hasSelectAll
						})
					};
				}
			);

			const permissionsSchemaUpdatedOptions =
				updatedOptions
					?.filter((option) => option.checked)
					?.map((option) => option?.value) || [];
			setValue(item.optionsSchema.name, permissionsSchemaUpdatedOptions);

			return {
				...item,
				optionsSchema: {
					...item.optionsSchema,
					options: updatedOptions
				}
			};
		});

		setHasSelectAllValue(!!hasSelectAll);
		setLatestActiveField('');
		setUpdatedPermissionsData(updatedData);
		setIsSelectAllDisabled(isAdmin);
	};

	const removeRoleBasedOptions = ({
		permissionsList
	}: {
		permissionsList: string[];
	}): string[] => {
		return permissionsList.filter(
			(option) => !allRolesPermissions?.includes(option)
		);
	};

	return {
		isLoading,
		updatedPermissionsData,
		isSelectAllDisabled,
		hasSelectAllValue,
		setLatestActiveField
	};
};

export default useEmployeePermissions;
