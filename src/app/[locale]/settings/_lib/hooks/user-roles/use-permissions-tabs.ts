'use client';

import {useMemo, useState, useCallback, SetStateAction} from 'react';
import {FieldPath, FieldValues} from 'react-hook-form';
import {
	IUsePermissionsTabsOptions,
	IUsePermissionsTabsResult
} from '@settings/_lib/models/user-roles.interface';

/**
 * Builds tab state and helpers for permissions selection UI.
 *
 * Accepts permission categories and a react-hook-form controlled field that stores the
 * selected permission keys (string[]). Initializes the active tab to the first category key,
 * derives the list of permissions for the active tab, and exposes a bridge to update the
 * underlying field when a single permission checkbox is toggled.
 *
 * @template TFieldValues, TName
 *
 * @param {IUsePermissionsTabsOptions<TFieldValues, TName>} options
 *        - permissions: Array of permission categories; first category key becomes initial tab when available
 *        - field: Controller field bound to the string[] of selected permission keys
 *
 * @returns {IUsePermissionsTabsResult}
 *          - activeTab: Key of the active permission category tab
 *          - setActiveTab: Setter to change the active tab key
 *          - getActivePermissions: Permissions belonging to the active category
 *          - onSinglePermissionCheckboxChange: Handler to update the selected keys in the form field
 *
 * @example
 * ```ts
 * const { activeTab, setActiveTab, getActivePermissions, onSinglePermissionCheckboxChange } =
 * 	usePermissionsTabs({ permissions, field });
 *
 * // Add a permission key
 * onSinglePermissionCheckboxChange(prev => ({ value: [...prev.value, 'users_read'] }));
 * ```
 */
export const usePermissionsTabs = <
	TFieldValues extends FieldValues,
	TName extends FieldPath<TFieldValues>
>(
		options: IUsePermissionsTabsOptions<TFieldValues, TName>
	): IUsePermissionsTabsResult => {
	const {permissions, field} = options;

	const [activeTab, setActiveTab] = useState<string>(
		permissions.length > 0 ? permissions[0].key : ''
	);

	const getActivePermissions = useMemo(
		() => permissions.filter((category) => category.key === activeTab),
		[activeTab, permissions]
	);

	/**
	 * Updates the react-hook-form field value for the permissions checkbox group.
	 * Accepts either a next value object `{ value: string[] }` or a function that
	 * receives the current `{ value: string[] }` and returns the next one.
	 */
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
		getActivePermissions,
		onSinglePermissionCheckboxChange
	};
};
