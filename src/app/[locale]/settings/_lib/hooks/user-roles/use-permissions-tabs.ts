'use client';

import {useMemo, useState, useCallback, SetStateAction} from 'react';
import {FieldPath, FieldValues} from 'react-hook-form';
import {
	IUsePermissionsTabsOptions,
	IUsePermissionsTabsResult
} from '@settings/_lib/models/user-roles.interface';

export function usePermissionsTabs<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
>(
	options: IUsePermissionsTabsOptions<TFieldValues, TName>
): IUsePermissionsTabsResult {
	const {permissions, field} = options;

	const [activeTab, setActiveTab] = useState<string>(
		permissions.length > 0 ? permissions[0].key : ''
	);

	const activePermissions = useMemo(
		() => permissions.filter((category) => category.key === activeTab),
		[activeTab, permissions]
	);

	const onSinglePermissionCheckboxChange = useCallback(
		(updateValue: SetStateAction<{value: string[]}>) => {
			const currentValue = (field.value as string[]) ?? [];
			const nextValue =
				typeof updateValue === 'function'
					? updateValue({value: currentValue}).value
					: updateValue.value;
			field.onChange(nextValue);
		},
		[field]
	);

	return {
		activeTab,
		setActiveTab,
		activePermissions,
		onSinglePermissionCheckboxChange
	};
}
