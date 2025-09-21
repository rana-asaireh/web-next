'use client';

import {useMemo, useState, useCallback, SetStateAction} from 'react';
import {ControllerRenderProps, FieldPath, FieldValues} from 'react-hook-form';
import {IPermissionCategory} from '../../models/permissions.interface';

interface IUsePermissionsTabsOptions<
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
> {
	permissions: IPermissionCategory[];
	field: ControllerRenderProps<TFieldValues, TName>;
}

interface IUsePermissionsTabsResult {
	activeTab: string;
	setActiveTab: (tab: string) => void;
	activePermissions: IPermissionCategory[];
	onCheckboxChange: (val: SetStateAction<{value: string[]}>) => void;
}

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

	const onCheckboxChange = useCallback(
		(val: SetStateAction<{value: string[]}>) => {
			if (typeof val === 'function') {
				const next = val({value: (field.value as string[]) ?? []});
				field.onChange(next.value);
			} else {
				field.onChange(val.value);
			}
		},
		[field]
	);

	return {
		activeTab,
		setActiveTab,
		activePermissions,
		onCheckboxChange
	};
}
